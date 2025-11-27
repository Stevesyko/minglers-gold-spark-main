import { Navigation } from "@/components/Navigation";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { ProfileCard } from "@/components/ProfileCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Heart, Shield, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-couple.jpg";
import profileWoman from "@/assets/profile-woman-1.jpg";
import profileMan from "@/assets/profile-man-1.jpg";

const Index = () => {
  const navigate = useNavigate();

  // Mock profiles for preview
  const sampleProfiles = [
    {
      name: "Sarah",
      age: 28,
      location: "New York",
      bio: "Adventure seeker and coffee enthusiast",
      imageUrl: profileWoman,
      isBlurred: true,
    },
    {
      name: "Michael",
      age: 32,
      location: "Brooklyn",
      bio: "Tech entrepreneur and food lover",
      imageUrl: profileMan,
      isBlurred: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-romantic">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={heroImage}
            alt="Romantic couple"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Find Your Perfect
              <span className="block bg-gradient-gold bg-clip-text text-transparent">
                Match Today
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Where meaningful connections begin. Join thousands finding love through our premium dating and matchmaking service.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button 
                size="lg"
                onClick={() => navigate("/auth")}
                className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
              >
                <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                Start Your Journey
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate("/about")}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Panel Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-[60%_40%] gap-8 max-w-7xl mx-auto">
          {/* Left: Dating Preview */}
          <div className="space-y-6 animate-fade-in">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Explore Our Dating Community
              </h2>
              <p className="text-muted-foreground">
                Browse profiles and find your perfect match
              </p>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search by interests, location..." 
                className="pl-10"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {sampleProfiles.map((profile, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProfileCard {...profile} />
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button 
                size="lg"
                onClick={() => navigate("/discover")}
                className="bg-gradient-gold text-primary-foreground hover:opacity-90"
              >
                Explore More Profiles
              </Button>
            </div>
          </div>

          {/* Right: Pricing Cards */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Premium Matchmaking
              </h2>
              <p className="text-muted-foreground">
                Get personalized matches from our experts
              </p>
            </div>

            <div className="space-y-4">
              <SubscriptionCard
                tier="bronze"
                price="$19"
                features={[
                  "Full site access",
                  "Unlimited browsing",
                  "Basic matching",
                ]}
              />
              <SubscriptionCard
                tier="silver"
                price="$39"
                features={[
                  "Everything in Bronze",
                  "3 curated matches/mo",
                  "Read receipts",
                ]}
              />
              <SubscriptionCard
                tier="gold"
                price="$79"
                features={[
                  "Everything in Silver",
                  "5 curated matches/mo",
                  "VIP badge & boost",
                ]}
                highlighted
              />
            </div>

            <div className="text-center">
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate("/pricing")}
              >
                View All Plans
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Why Choose <span className="bg-gradient-gold bg-clip-text text-transparent">CJ's Minglers</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Verified Profiles",
                description: "Every profile is verified for your safety and peace of mind",
              },
              {
                icon: Heart,
                title: "Smart Matching",
                description: "Our algorithm and experts find your perfect compatibility",
              },
              {
                icon: Star,
                title: "Premium Experience",
                description: "Enjoy a luxury dating experience with exclusive features",
              },
            ].map((feature, index) => (
              <div 
                key={index}
                className="text-center space-y-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="w-12 h-12 text-primary mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6 bg-card p-12 rounded-lg shadow-premium animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground">
            Ready to Find Your <span className="bg-gradient-gold bg-clip-text text-transparent">Perfect Match?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of singles who have found love through CJ's Minglers
          </p>
          <Button 
            size="lg"
            onClick={() => navigate("/auth")}
            className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
          >
            Join Now - It's Free
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
