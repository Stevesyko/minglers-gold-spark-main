import { ReactNode } from "react";
import { useMatchNotifications } from "@/hooks/useMatchNotifications";

export const MatchNotificationProvider = ({ children }: { children: ReactNode }) => {
  useMatchNotifications();
  return <>{children}</>;
};

