import { SiteLayout } from "@/components/layout/site-layout";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const SettingsPage = () => {
  const { mode, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <SiteLayout>
      <div className="px-6 py-12 max-w-4xl mx-auto space-y-8">
        <header>
          <p className="text-xs tracking-[0.4em] text-gold uppercase">
            Settings
          </p>
          <h1 className="text-4xl font-serif mt-2">Control Center</h1>
        </header>
        <BrandCard className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Theme</p>
              <p className="text-sm text-white/60">
                Toggle between Midnight and Light mode.
              </p>
            </div>
            <BrandButton variant="outline" onClick={toggleTheme}>
              Switch to {mode === "dark" ? "Light" : "Dark"}
            </BrandButton>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Notifications</p>
              <p className="text-sm text-white/60">Concierge + match updates</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-14 h-7 bg-white/10 peer-checked:bg-gold rounded-full transition-all"></div>
              <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full peer-checked:translate-x-7 transition"></span>
            </label>
          </div>
          <div>
            <p className="font-semibold">Change Password</p>
            <div className="grid gap-3 mt-3 md:grid-cols-2">
              <input
                type="password"
                placeholder="Current password"
                className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <input
                type="password"
                placeholder="New password"
                className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
            <BrandButton className="mt-4">Update Password</BrandButton>
          </div>
          <div className="border-t border-white/10 pt-4">
            <p className="font-semibold text-red-300">Delete Account</p>
            <p className="text-sm text-white/60">
              Permanently remove your profile and data.
            </p>
            <BrandButton className="mt-4" variant="outline">
              Delete Account
            </BrandButton>
          </div>
          <div className="border-t border-white/10 pt-4">
            <p className="font-semibold">Log Out</p>
            <p className="text-sm text-white/60">
              Sign out of CJ&apos;s Minglers on this device.
            </p>
            <BrandButton
              className="mt-4"
              variant="outline"
              onClick={async () => {
                await logout();
                navigate("/auth/login");
              }}
            >
              Log Out
            </BrandButton>
          </div>
        </BrandCard>
      </div>
    </SiteLayout>
  );
};

export default SettingsPage;

