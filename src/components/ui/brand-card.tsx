import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BrandCardProps = {
  children: ReactNode;
  className?: string;
  glow?: boolean;
};

export const BrandCard = ({ children, className, glow }: BrandCardProps) => {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 text-white",
        glow && "shadow-[0_0_60px_rgba(212,175,55,0.25)] border-gold/40",
        className,
      )}
    >
      {children}
    </div>
  );
};

