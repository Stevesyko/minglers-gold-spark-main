import { useEffect, useState } from "react";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { SiteLayout } from "@/components/layout/site-layout";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

type MatchProfile = {
  id: string;
  name: string;
  details?: string;
  avatar?: string | null;
};

const MatchesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [matches, setMatches] = useState<MatchProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMatches = async () => {
      if (!user) return;
      setLoading(true);

      // Find all users I've liked
      const { data: myLikes, error } = await supabase
        .from("likes")
        .select("liked_user")
        .eq("liked_by", user.id)
        .in("type", ["like", "superlike"]);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      const likedIds = (myLikes ?? []).map((l) => l.liked_user);
      if (likedIds.length === 0) {
        setMatches([]);
        setLoading(false);
        return;
      }

      // Find reciprocal likes
      const { data: reciprocal, error: error2 } = await supabase
        .from("likes")
        .select("liked_by")
        .in("liked_by", likedIds)
        .eq("liked_user", user.id)
        .in("type", ["like", "superlike"]);

      if (error2) {
        console.error(error2);
        setLoading(false);
        return;
      }

      const matchIds = Array.from(
        new Set((reciprocal ?? []).map((r) => r.liked_by as string)),
      );

      if (matchIds.length === 0) {
        setMatches([]);
        setLoading(false);
        return;
      }

      const { data: profiles, error: error3 } = await supabase
        .from("profiles")
        .select("id, display_name, age, location, bio")
        .in("id", matchIds);

      if (error3) {
        console.error(error3);
        setLoading(false);
        return;
      }

      const result: MatchProfile[] = [];
      for (const p of profiles ?? []) {
        let avatar: string | null = null;
        const { data: objects } = await supabase.storage
          .from("profile-photos")
          .list(`${p.id}`, { limit: 1 });
        if (objects && objects.length > 0) {
          const { data: urlData } = supabase.storage
            .from("profile-photos")
            .getPublicUrl(`${p.id}/${objects[0].name}`);
          avatar = urlData.publicUrl;
        }
        result.push({
          id: p.id,
          name: p.display_name ?? "Member",
          details: p.location ?? undefined,
          avatar,
        });
      }

      setMatches(result);
      setLoading(false);
    };

    loadMatches();
  }, [user]);

  return (
    <SiteLayout>
      <div className="px-6 py-12 max-w-5xl mx-auto space-y-8">
        <header>
          <p className="text-xs tracking-[0.4em] text-gold uppercase">
            Matches
          </p>
          <h1 className="text-4xl font-serif mt-2">Mutual Chemistry</h1>
          <p className="text-white/70 mt-2">
            When both members like each other, the conversation opens
            instantly.
          </p>
        </header>
        {loading ? (
          <div className="text-white/60 py-16 text-center">Loading...</div>
        ) : matches.length === 0 ? (
          <div className="text-white/60 py-16 text-center">
            No matches yet. Start liking profiles in Dating.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {matches.map((match) => (
              <BrandCard
                key={match.id}
                className="flex gap-4 items-center justify-between"
              >
                <div className="flex gap-4 items-center">
                  {match.avatar ? (
                    <img
                      src={match.avatar}
                      alt={match.name}
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-xs text-white/50">
                      No photo
                    </div>
                  )}
                  <div>
                    <p className="text-lg font-serif">{match.name}</p>
                    {match.details && (
                      <p className="text-white/70 text-sm">{match.details}</p>
                    )}
                    <p className="text-xs text-white/40 mt-2">
                      Mutual like — messaging enabled according to your plan.
                    </p>
                  </div>
                </div>
                <BrandButton
                  variant="outline"
                  onClick={() =>
                    navigate("/dashboard/messages", {
                      state: { peerId: match.id, peerName: match.name },
                    })
                  }
                >
                  Message
                </BrandButton>
              </BrandCard>
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
};

export default MatchesPage;

