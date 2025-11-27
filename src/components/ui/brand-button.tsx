import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BrandButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "gold" | "outline" | "ghost";
  isFullWidth?: boolean;
};

export const BrandButton = ({
  children,
  className,
  variant = "gold",
  isFullWidth,
  ...props
}: BrandButtonProps) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  const variants = {
    gold: "bg-gradient-to-r from-[#a86812] via-[#d99a2b] to-[#f5c35b] text-black shadow-[0_15px_35px_rgba(217,154,43,0.4)] hover:shadow-[0_20px_40px_rgba(217,154,43,0.5)] hover:opacity-95 transition-all",
    outline:
      "border border-white/20 text-white hover:border-[#d99a2b] hover:text-[#f5c35b] bg-transparent",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      className={cn(base, variants[variant], isFullWidth && "w-full", className)}
      {...props}
    >
      {children}
    </button>
  );
};

