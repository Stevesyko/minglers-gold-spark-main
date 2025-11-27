import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SubscriptionCardProps {
  tier: "bronze" | "silver" | "gold";
  price: string;
  features: string[];
  highlighted?: boolean;
}

const tierConfig = {
  bronze: {
    name: "Bronze",
    color: "mocha-brown",
    gradient: "bg-gradient-to-br from-mocha-brown to-charcoal-cocoa",
  },
  silver: {
    name: "Silver",
    color: "muted",
    gradient: "bg-gradient-to-br from-muted to-secondary",
  },
  gold: {
    name: "Gold",
    color: "primary",
    gradient: "bg-gradient-gold",
  },
};

export const SubscriptionCard = ({ 
  tier, 
  price, 
  features, 
  highlighted 
}: SubscriptionCardProps) => {
  const config = tierConfig[tier];
  
  return (
    <Card 
      className={cn(
        "relative p-6 transition-all hover:scale-105",
        highlighted && "ring-2 ring-primary animate-glow shadow-premium"
      )}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className={cn(
            "px-4 py-1 rounded-full text-sm font-semibold",
            config.gradient,
            "text-primary-foreground"
          )}>
            Most Popular
          </span>
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <h3 className={cn(
            "text-2xl font-bold mb-2",
            highlighted && "bg-gradient-gold bg-clip-text text-transparent"
          )}>
            {config.name}
          </h3>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-foreground">{price}</span>
            {price !== "Free" && <span className="text-muted-foreground">/month</span>}
          </div>
        </div>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className={cn(
                "w-5 h-5 mt-0.5 flex-shrink-0",
                highlighted ? "text-primary" : "text-muted-foreground"
              )} />
              <span className="text-sm text-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        <Button 
          className={cn(
            "w-full",
            highlighted && "bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
          )}
          variant={highlighted ? "default" : "outline"}
        >
          Select {config.name}
        </Button>
      </div>
    </Card>
  );
};
