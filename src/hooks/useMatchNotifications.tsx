import { useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const useMatchNotifications = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const lastMatchCheckRef = useRef<Date>(new Date());
  const notifiedMatchesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!user) return;

    const checkForNewMatches = async () => {
      try {
        // Get all users I've liked
        const { data: myLikes } = await supabase
          .from("likes")
          .select("liked_user, created_at")
          .eq("liked_by", user.id)
          .in("type", ["like", "superlike"]);

        if (!myLikes || myLikes.length === 0) return;

        const likedIds = myLikes.map((l) => l.liked_user);

        // Check for reciprocal likes (matches) created after last check
        const { data: reciprocalLikes } = await supabase
          .from("likes")
          .select("liked_by, created_at")
          .in("liked_by", likedIds)
          .eq("liked_user", user.id)
          .in("type", ["like", "superlike"])
          .gte("created_at", lastMatchCheckRef.current.toISOString());

        if (reciprocalLikes && reciprocalLikes.length > 0) {
          // Get profile info for new matches
          const matchIds = reciprocalLikes.map((r) => r.liked_by);
          const { data: profiles } = await supabase
            .from("profiles")
            .select("id, display_name")
            .in("id", matchIds);

          profiles?.forEach((profile) => {
            // Only notify if we haven't notified for this match yet
            if (!notifiedMatchesRef.current.has(profile.id)) {
              notifiedMatchesRef.current.add(profile.id);
              toast({
                title: "🎉 It's a Match!",
                description: `You and ${profile.display_name || "someone"} liked each other!`,
                duration: 5000,
              });
            }
          });
        }

        lastMatchCheckRef.current = new Date();
      } catch (error) {
        console.error("Error checking for matches:", error);
      }
    };

    // Check immediately
    checkForNewMatches();

    // Set up polling every 10 seconds
    const interval = setInterval(checkForNewMatches, 10000);

    return () => clearInterval(interval);
  }, [user, toast]);
};

