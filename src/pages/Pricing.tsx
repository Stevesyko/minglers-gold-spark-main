import { Navigation } from "@/components/Navigation";
import { SubscriptionCard } from "@/components/SubscriptionCard";

const Pricing = () => {
  const tiers = [
    {
      tier: "bronze" as const,
      price: "$19",
      features: [
        "Full access to dating site",
        "Unlimited profile browsing",
        "Basic matching algorithm",
        "Standard support",
      ],
    },
    {
      tier: "silver" as const,
      price: "$39",
      features: [
        "Everything in Bronze",
        "3 curated matches per month",
        "Read receipts",
        "Priority support",
        "Advanced filters",
      ],
      highlighted: true,
    },
    {
      tier: "gold" as const,
      price: "$79",
      features: [
        "Everything in Silver",
        "5 curated matches per month",
        "Video chat feature",
        "VIP badge on profile",
        "Boosted profile visibility",
        "Dedicated matchmaker",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-romantic">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Choose Your <span className="bg-gradient-gold bg-clip-text text-transparent">Perfect Plan</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upgrade your dating experience with our premium matchmaking services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start pt-8">
            {tiers.map((tier) => (
              <div key={tier.tier} className="animate-fade-in">
                <SubscriptionCard {...tier} />
              </div>
            ))}
          </div>

          <div className="text-center pt-8 space-y-4">
            <p className="text-muted-foreground">
              All plans include secure messaging and photo verification
            </p>
            <p className="text-sm text-muted-foreground">
              Cancel anytime • No hidden fees • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;
