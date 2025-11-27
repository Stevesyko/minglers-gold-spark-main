import { BrandButton } from "@/components/ui/brand-button";
import { BrandCard } from "@/components/ui/brand-card";
import { SiteLayout } from "@/components/layout/site-layout";
import { Link } from "react-router-dom";

const packages = [
  {
    name: "Bronze",
    price: "$29/mo",
    perks: ["Guided onboarding", "Access to discovery", "3 likes per day"],
  },
  {
    name: "Silver",
    price: "$59/mo",
    perks: ["Everything in Bronze", "Unlimited likes", "3 curated matches"],
  },
  {
    name: "Gold",
    price: "$129/mo",
    perks: [
      "Everything in Silver",
      "Dedicated match concierge",
      "Weekly profile boosts",
    ],
    highlight: true,
  },
];

const LandingPage = () => {
  return (
    <SiteLayout>
      <section className="px-6 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Elite Matchmaking
            </p>
            <h1 className="text-4xl lg:text-5xl font-serif text-white">
              Welcome to CJ&apos;s Minglers
            </h1>
            <p className="text-white/70 leading-relaxed">
              An intimate network for intentional singles. Share your story once
              and let our concierge take it from there.
            </p>
            <p className="text-white/60 text-sm">
              Start with the seven-part assessment. Approved members receive
              credentials privately.
            </p>
          </div>
          <BrandCard className="bg-gradient-to-br from-white/5 to-transparent">
            <h2 className="text-2xl font-serif mb-6">How it works</h2>
            <ol className="space-y-4">
              {[
                "Answer seven private questions.",
                "Review curated profiles and concierge intros.",
                "Upgrade to CJ Gold for premium visibility.",
              ].map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="text-gold text-xl font-serif">
                    {idx + 1}.
                  </span>
                  <p className="text-white/80">{step}</p>
                </li>
              ))}
            </ol>
          </BrandCard>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          <BrandCard>
            <h3 className="text-xl font-serif mb-4">Dating Approach</h3>
            <p className="text-white/70">
              Private profiles, slow introductions, no endless swiping.
            </p>
          </BrandCard>
          <BrandCard>
            <h3 className="text-xl font-serif mb-4">Matching Concierge</h3>
            <p className="text-white/70">
              Share your non-negotiables. We arrange the rest.
            </p>
          </BrandCard>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-serif text-center mb-10">
            Membership Packages
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <BrandCard
                key={pkg.name}
                glow={pkg.highlight}
                className={pkg.highlight ? "bg-gold/10" : ""}
              >
                <p className="text-sm uppercase tracking-[0.3em] text-white/50">
                  {pkg.name}
                </p>
                <p className="text-3xl font-serif mt-3">{pkg.price}</p>
                <ul className="mt-5 space-y-3 text-white/75">
                  {pkg.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                <BrandButton className="mt-6" variant={pkg.highlight ? "gold" : "outline"}>
                  Choose {pkg.name}
                </BrandButton>
              </BrandCard>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default LandingPage;

