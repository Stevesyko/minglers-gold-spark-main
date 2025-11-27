import { User, CreditCard, Info, LogIn, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LOGO_MARK = "/Minglers.jpg";

export const Navigation = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button 
            onClick={() => navigate("/landing")}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-10 rounded-full bg-black/60 border border-white/10 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
              <img
                src={LOGO_MARK}
                alt="CJ's Minglers crest"
                className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
              />
            </div>
            <span className="text-2xl font-bold tracking-tight text-cream group-hover:text-gold transition-colors">
              CJ's Minglers
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigate("/landing")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => navigate("/discover")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Dating
            </button>
            <button 
              onClick={() => navigate("/dashboard/matches")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Matches
            </button>
            <button 
              onClick={() => navigate("/pricing")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Pricing
            </button>
            <button 
              onClick={() => navigate("/dashboard/profile")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Profile
            </button>
            <button 
              onClick={() => navigate("/dashboard/settings")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Settings
            </button>
          </div>

          <div className="flex items-center gap-3"></div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="flex items-center justify-around py-3">
          <button 
            onClick={() => navigate("/landing")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <img src={LOGO_MARK} alt="CJ's" className="w-6 h-6 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" />
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => navigate("/discover")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <User className="w-5 h-5" />
            <span className="text-xs">Dating</span>
          </button>
          <button 
            onClick={() => navigate("/dashboard/matches")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-xs">Matches</span>
          </button>
          <button 
            onClick={() => navigate("/pricing")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <Info className="w-5 h-5" />
            <span className="text-xs">Pricing</span>
          </button>
          <button 
            onClick={() => navigate("/dashboard/profile")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
          <button 
            onClick={() => navigate("/dashboard/settings")}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
