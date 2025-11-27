import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { SiteLayout } from "@/components/layout/site-layout";
import { Link } from "react-router-dom";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useAuth } from "@/context/AuthContext";

const quickLinks = [
  { label: "Start Swiping", href: "/dashboard/dating" },
  { label: "View Matches", href: "/dashboard/matches" },
  { label: "Messages", href: "/dashboard/messages" },
  { label: "Upgrade to Gold", href: "/pricing" },
];

const DashboardHome = () => {
  const { coords, permissionState, error } = useGeolocation();
  const { user } = useAuth();
  const userName = user?.fullName || user?.email?.split("@")[0] || "there";

  return (
    <SiteLayout>
      <div className="px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-10">
          <header className="space-y-3">
            <h1 className="text-4xl font-serif">Welcome back, {userName}</h1>
            <div className="space-y-2 text-white/70">
              <p>
                Your profile is 78% complete. Finish your preferences for higher
                visibility in the Gold Lounge.
              </p>
              {permissionState === "granted" && coords && (
                <p className="text-sm text-white/60">
                  Location locked to latitude {coords.latitude.toFixed(2)},{" "}
                  longitude {coords.longitude.toFixed(2)} for nearby match
                  suggestions.
                </p>
              )}
              {permissionState === "denied" && (
                <p className="text-sm text-red-300">
                  Enable location access to prioritize members near you.
                </p>
              )}
              {error && (
                <p className="text-sm text-red-300">
                  {error}. You can refresh permissions in your browser settings.
                </p>
              )}
            </div>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            <BrandCard>
              <p className="text-sm text-white/60 uppercase tracking-[0.3em]">
                Profile Completion
              </p>
              <p className="text-3xl font-serif mt-3">78%</p>
              <div className="mt-4 h-3 rounded-full bg-white/5">
                <div className="h-full rounded-full bg-gradient-to-r from-gold to-gold/60 w-[78%]" />
              </div>
              <Link to="/dashboard/profile">
                <BrandButton className="mt-5" variant="outline">
                  Complete Profile
                </BrandButton>
              </Link>
            </BrandCard>
            <BrandCard>
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">
                Match Highlights
              </p>
              <ul className="mt-4 space-y-2 text-white/80">
                <li>3 new curated intros waiting</li>
                <li>12 profile views in the last 24h</li>
                <li>2 super likes pending replies</li>
              </ul>
            </BrandCard>
            <BrandCard>
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">
                Concierge Tips
              </p>
              <p className="text-white/70 mt-3">
                Boost your profile every Friday between 6-9pm for peak
                visibility among Gold members.
              </p>
            </BrandCard>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <BrandCard>
              <h2 className="text-2xl font-serif mb-4">Quick Actions</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {quickLinks.map((action) => (
                  <Link key={action.label} to={action.href}>
                    <BrandButton isFullWidth variant="outline">
                      {action.label}
                    </BrandButton>
                  </Link>
                ))}
              </div>
            </BrandCard>
            <BrandCard>
              <h2 className="text-2xl font-serif mb-4">Upcoming Invitations</h2>
              <p className="text-white/70">
                Friday, 8pm — Private wine tasting in West Hollywood with
                curated matches. RSVP closes in 6 hours.
              </p>
              <BrandButton className="mt-4">Confirm Attendance</BrandButton>
            </BrandCard>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

export default DashboardHome;

