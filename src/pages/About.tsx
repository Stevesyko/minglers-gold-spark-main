import { Navigation } from "@/components/Navigation";
import { Heart, Shield, Star, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Authentic Connections",
      description: "We verify every profile to ensure genuine people looking for real relationships.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your privacy and security are our top priorities. All data is encrypted and protected.",
    },
    {
      icon: Star,
      title: "Premium Matching",
      description: "Our expert matchmakers personally curate matches based on compatibility and preferences.",
    },
    {
      icon: Users,
      title: "Diverse Community",
      description: "Join thousands of singles from all walks of life finding meaningful connections.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-romantic">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-24 md:pb-8">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              About <span className="bg-gradient-gold bg-clip-text text-transparent">CJ's Minglers</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're not just another dating app. We're a community dedicated to helping people find 
              genuine, lasting connections through a blend of modern technology and personalized matchmaking.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="p-6 transition-all hover:scale-105 hover:shadow-gold animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="bg-card p-8 rounded-lg shadow-card">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded with a passion for bringing people together, CJ's Minglers combines the convenience 
                of modern dating apps with the personalized touch of traditional matchmaking services.
              </p>
              <p>
                We believe that everyone deserves to find love, and we're committed to creating a safe, 
                welcoming environment where authentic connections can flourish. Our team of experienced 
                matchmakers works alongside cutting-edge technology to help you find someone truly compatible.
              </p>
              <p>
                Whether you're looking for casual dating or a serious relationship, CJ's Minglers provides 
                the tools, support, and community to help you succeed in your search for love.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
