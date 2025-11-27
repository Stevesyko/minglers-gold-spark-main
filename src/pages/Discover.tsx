import { useEffect, useState } from "react";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { SiteLayout } from "@/components/layout/site-layout";

type SwipeProfile = {
  id: string;
  name: string;
  age?: number | null;
  location?: string | null;
  bio?: string | null;
  imageUrl?: string | null;
};

const Discover = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<SwipeProfile[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | "up" | null>(null);

  useEffect(() => {
    const loadProfiles = async () => {
      if (!user) return;
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("id, display_name, age, location, bio")
        .neq("id", user.id)
        .limit(30);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      const results: SwipeProfile[] = [];
      for (const row of data ?? []) {
        let imageUrl: string | null = null;
        const { data: objects } = await supabase.storage
          .from("profile-photos")
          .list(`${row.id}`, { limit: 1 });
        if (objects && objects.length > 0) {
          const { data: urlData } = supabase.storage
            .from("profile-photos")
            .getPublicUrl(`${row.id}/${objects[0].name}`);
          imageUrl = urlData.publicUrl;
        }
        results.push({
          id: row.id,
          name: row.display_name ?? "Member",
          age: row.age,
          location: row.location,
          bio: row.bio,
          imageUrl,
        });
      }

      setProfiles(results);
      setIndex(0);
      setLoading(false);
    };

    loadProfiles();
  }, [user]);

  const current = profiles[index] ?? null;

  const handleLike = async (type: "like" | "superlike" | "pass") => {
    if (!user || !current) return;
    
    if (type !== "pass") {
      // Insert the like
      await supabase.from("likes").insert({
        liked_by: user.id,
        liked_user: current.id,
        type,
      });

      // Check if it's a mutual like (match)
      const { data: reciprocal } = await supabase
        .from("likes")
        .select("id")
        .eq("liked_by", current.id)
        .eq("liked_user", user.id)
        .in("type", ["like", "superlike"])
        .maybeSingle();

      if (reciprocal) {
        // It's a match!
        toast({
          title: "🎉 It's a Match!",
          description: `You and ${current.name} liked each other! Start a conversation now.`,
          duration: 5000,
        });
      }
    }

    if (type === "superlike") {
      // enforce limits later based on subscription
    }
    
    // trigger swipe animation
    setSwipeDirection(type === "pass" ? "left" : "right");
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % (profiles.length || 1));
      setSwipeDirection(null);
    }, 250);
  };

  const handleMessage = async () => {
    if (!user || !current) return;

    // Only allow messaging when there is a mutual like
    const { data, error } = await supabase
      .from("likes")
      .select("id")
      .eq("liked_by", current.id)
      .eq("liked_user", user.id)
      .in("type", ["like", "superlike"])
      .maybeSingle();

    if (error) {
      console.error(error);
      alert("Unable to check match status. Please try again.");
      return;
    }

    if (!data) {
      alert("You can message once you both like each other.");
      return;
    }

    // Navigate to messages page with this person selected
    window.location.href = `/dashboard/messages?peer=${current.id}`;
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 pt-8 pb-24 md:pb-10 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="max-w-xl w-full space-y-6 text-center">
          <div>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Dating
            </p>
            <h1 className="text-3xl font-serif text-white">
              Curated introductions
            </h1>
          </div>

          {loading || !current ? (
            <div className="text-white/60 py-20">
              {loading ? "Loading profiles..." : "No more profiles to show."}
            </div>
          ) : (
            <>
              <BrandCard
                className={`overflow-hidden p-0 transition-transform duration-200 ease-out ${
                  swipeDirection === "left"
                    ? "-translate-x-full opacity-0"
                    : swipeDirection === "right"
                    ? "translate-x-full opacity-0"
                    : "translate-x-0 opacity-100"
                }`}
              >
                <div className="relative">
                  {current.imageUrl ? (
                    <img
                      src={current.imageUrl}
                      alt={current.name}
                      className="w-full h-[420px] object-cover"
                    />
                  ) : (
                    <div className="w-full h-[420px] flex items-center justify-center bg-white/5 text-white/40 text-sm">
                      No photo yet
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-left">
                    <h2 className="text-2xl font-serif">
                      {current.name}
                      {current.age ? `, ${current.age}` : ""}
                    </h2>
                    {current.location && (
                      <p className="text-white/70 text-sm">
                        {current.location}
                      </p>
                    )}
                    {current.bio && (
                      <p className="mt-3 text-white/80 line-clamp-3">
                        {current.bio}
                      </p>
                    )}
                  </div>
                </div>
              </BrandCard>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <BrandButton
                  variant="outline"
                  className="px-6"
                  onClick={() => handleLike("pass")}
                >
                  Pass
                </BrandButton>
                <BrandButton className="px-8" onClick={() => handleLike("like")}>
                  Like
                </BrandButton>
                <BrandButton
                  variant="gold"
                  className="px-6"
                  onClick={() => handleLike("superlike")}
                >
                  Super Like
                </BrandButton>
              </div>
              <div className="flex justify-center">
                <BrandButton
                  variant="outline"
                  className="px-6"
                  onClick={handleMessage}
                >
                  Message
                </BrandButton>
              </div>
            </>
          )}
        </div>
      </div>
    </SiteLayout>
  );
};

export default Discover;
