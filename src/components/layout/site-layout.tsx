import { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { DashboardNav } from "@/components/DashboardNav";
import { useLocation } from "react-router-dom";

type SiteLayoutProps = {
  children: ReactNode;
  withNav?: boolean;
};

export const SiteLayout = ({ children, withNav = true }: SiteLayoutProps) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const isAuthPage = location.pathname.startsWith("/auth") || location.pathname === "/";

  return (
    <div className="min-h-screen bg-black text-white">
      {withNav && (isDashboard ? <DashboardNav /> : <Navigation />)}
      <main className={withNav && !isDashboard ? "pt-20" : isDashboard ? "pt-20 pb-20" : ""}>
        {children}
      </main>
    </div>
  );
};

