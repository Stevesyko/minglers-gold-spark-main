import { Home, Heart, MessageCircle, User, Settings, Sparkles } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const LOGO_MARK = "/Minglers.jpg";

export const DashboardNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/dashboard" },
    { icon: Sparkles, label: "Dating", path: "/dashboard/dating" },
    { icon: Heart, label: "Matches", path: "/dashboard/matches" },
    { icon: MessageCircle, label: "Messages", path: "/dashboard/messages" },
    { icon: User, label: "Profile", path: "/dashboard/profile" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Logo at top left */}
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 group"
        >
          <div className="h-12 w-12 rounded-lg bg-black/40 border border-white/10 p-1.5 shadow-lg backdrop-blur-sm">
            <img
              src={LOGO_MARK}
              alt="CJ's Minglers"
              className="h-full w-full object-contain"
            />
          </div>
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    "flex flex-col items-center gap-1 transition-colors min-w-[60px]",
                    active
                      ? "text-[#d99a2b]"
                      : "text-white/60 hover:text-white/80"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                  {active && (
                    <div className="w-1 h-1 rounded-full bg-[#d99a2b] mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};

