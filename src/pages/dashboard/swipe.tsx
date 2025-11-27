import { useState } from "react";
import { BrandButton } from "@/components/ui/brand-button";
import { BrandCard } from "@/components/ui/brand-card";
import { SiteLayout } from "@/components/layout/site-layout";

const profiles = [
  {
    id: 1,
    name: "Leila, 32",
    location: "New York • 2 miles away",
    bio: "Art director, jazz devotee, sunset chaser. Looking for intentional conversations.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Noah, 34",
    location: "Miami • 5 miles away",
    bio: "Restaurateur, salsa nights, loves planning seaside escapes.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
  },
];

const SwipePage = () => {
  const [index, setIndex] = useState(0);
  const current = profiles[index % profiles.length];

  const handleSwipe = () => {
    setIndex((prev) => prev + 1);
  };

  return (
    <SiteLayout>
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10">
        <div className="max-w-xl w-full space-y-6 text-center">
          <div>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Swipe Lounge
            </p>
            <h1 className="text-3xl font-serif">Intentional introductions</h1>
          </div>
          <BrandCard className="overflow-hidden p-0">
            <div className="relative">
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-left">
                <h2 className="text-2xl font-serif">{current.name}</h2>
                <p className="text-white/70 text-sm">{current.location}</p>
                <p className="mt-3 text-white/80">{current.bio}</p>
              </div>
            </div>
          </BrandCard>
          <div className="flex items-center justify-center gap-4">
            <BrandButton
              variant="outline"
              className="px-6"
              onClick={handleSwipe}
            >
              Pass
            </BrandButton>
            <BrandButton className="px-8" onClick={handleSwipe}>
              Like
            </BrandButton>
            <BrandButton
              variant="gold"
              className="px-6"
              onClick={handleSwipe}
            >
              Super Like
            </BrandButton>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

export default SwipePage;

