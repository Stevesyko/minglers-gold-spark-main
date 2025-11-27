import { MapPin, Heart, X, Star, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  name: string;
  age: number;
  location: string;
  bio: string;
  imageUrl: string;
  isBlurred?: boolean;
  isPremium?: boolean;
  isVerified?: boolean;
}

export const ProfileCard = ({
  name,
  age,
  location,
  bio,
  imageUrl,
  isBlurred = false,
  isPremium = false,
  isVerified = false,
}: ProfileCardProps) => {
  return (
    <Card className="relative overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] shadow-card">
      <div className="relative h-[400px]">
        <img
          src={imageUrl}
          alt={name}
          className={cn(
            "w-full h-full object-cover",
            isBlurred && "blur-lg"
          )}
        />
        
        {isBlurred && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
            <div className="text-center space-y-2">
              <Shield className="w-12 h-12 text-primary mx-auto" />
              <p className="text-sm font-semibold text-foreground">Upgrade to view</p>
              <p className="text-xs text-muted-foreground">Premium feature</p>
            </div>
          </div>
        )}

        <div className="absolute top-4 right-4 flex gap-2">
          {isPremium && (
            <Badge className="bg-gradient-gold text-primary-foreground border-0">
              <Star className="w-3 h-3 mr-1" fill="currentColor" />
              VIP
            </Badge>
          )}
          {isVerified && (
            <Badge variant="secondary">
              <Shield className="w-3 h-3 mr-1" />
              Verified
            </Badge>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6">
          <h3 className="text-2xl font-bold text-foreground mb-1">
            {name}, {age}
          </h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
            <MapPin className="w-4 h-4" />
            {location}
          </div>
          <p className="text-sm text-foreground line-clamp-2">{bio}</p>
        </div>
      </div>

      {!isBlurred && (
        <div className="flex items-center justify-center gap-4 p-4 bg-card">
          <button className="w-14 h-14 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground transition-all flex items-center justify-center">
            <X className="w-6 h-6" />
          </button>
          <button className="w-16 h-16 rounded-full bg-gradient-gold hover:opacity-90 transition-all flex items-center justify-center shadow-gold">
            <Heart className="w-7 h-7 text-primary-foreground" fill="currentColor" />
          </button>
          <button className="w-14 h-14 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-all flex items-center justify-center">
            <Star className="w-6 h-6" />
          </button>
        </div>
      )}
    </Card>
  );
};
