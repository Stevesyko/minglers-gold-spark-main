import { SiteLayout } from "@/components/layout/site-layout";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Start with our complimentary lounge access.",
    features: [
      "Create profile & browse Dating",
      "Unlimited likes",
      "1 Super Like / month",
      "1 message / month to a match",
      "Match previews blurred until upgrade",
    ],
  },
  {
    name: "Bronze",
    price: "$29/mo",
    description: "For intentional daters ready for curated access.",
    features: [
      "Everything in Free",
      "4 Super Likes / week",
      "See & chat with up to 3 clear matches / month",
      "Unlimited messaging with those 3 matches",
      "Additional matches stay blurred until upgrade",
    ],
  },
  {
    name: "Silver",
    price: "$79/mo",
    description: "Upgrade to full, frictionless conversations.",
    features: [
      "Everything in Free & Bronze",
      "7 Super Likes / week",
      "See up to 6 clear matches / month",
      "Unlimited messaging with all your matches",
    ],
  },
  {
    name: "Gold",
    price: "$149/mo",
    description: "Our flagship concierge membership for power daters.",
    features: [
      "Everything in Bronze & Silver",
      "12 Super Likes / week",
      "See up to 12 clear matches / month",
      "Priority placement in the Dating carousel",
      "Concierge guidance on who to meet first",
    ],
    highlight: true,
  },
];

const PricingPage = () => {
  return (
    <SiteLayout>
      <div className="px-6 py-16">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">
            Membership
          </p>
          <h1 className="text-4xl font-serif">Choose your tier</h1>
          <p className="text-white/70">
            Each membership unlocks curated introductions plus exclusive access
            to CJ experiences.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-4 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <BrandCard
              key={tier.name}
              glow={tier.highlight}
              className={tier.highlight ? "bg-gold/10" : ""}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-white/50">
                {tier.name}
              </p>
              <p className="text-3xl font-serif mt-3">{tier.price}</p>
              <p className="text-white/70 mt-3">{tier.description}</p>
              <ul className="mt-5 space-y-3 text-white/80 text-sm">
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <BrandButton className="mt-6">
                Choose {tier.name}
              </BrandButton>
            </BrandCard>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
};

export default PricingPage;

