import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        "midnight-velvet": "hsl(var(--midnight-velvet))",
        "charcoal-cocoa": "hsl(var(--charcoal-cocoa))",
        "mocha-brown": "hsl(var(--mocha-brown))",
        "liquid-gold": "hsl(var(--liquid-gold))",
        "premium-gold": "hsl(var(--premium-gold))",
        "caramel-cream": "hsl(var(--caramel-cream))",
        midnight: "#000000",
        charcoal: "#0F0F0F",
        panel: "#161616",
        "onyx-border": "#262626",
        cream: "#E2E2E2",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F4C430",
          dim: "#8B7228",
          glass: "rgba(212, 175, 55, 0.1)",
        },
      },
      backgroundImage: {
        "gradient-gold": "var(--gradient-gold)",
        "gradient-dark": "var(--gradient-dark)",
        "gradient-romantic": "var(--gradient-romantic)",
        "gold-gradient": "linear-gradient(135deg, #B8860B 0%, #F4C430 50%, #D4AF37 100%)",
        "subtle-glow": "radial-gradient(circle at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)",
      },
      boxShadow: {
        "gold": "var(--shadow-gold)",
        "card": "var(--shadow-card)",
        "premium": "var(--shadow-premium)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "glow": {
          "0%, 100%": { boxShadow: "0 0 20px hsla(43 65% 53% / 0.3)" },
          "50%": { boxShadow: "0 0 40px hsla(51 100% 50% / 0.5)" }
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "card-out-right": {
          "0%": { transform: "translateX(0) rotate(0)", opacity: "1" },
          "100%": { transform: "translateX(150%) rotate(20deg)", opacity: "0" },
        },
        "card-out-left": {
          "0%": { transform: "translateX(0) rotate(0)", opacity: "1" },
          "100%": { transform: "translateX(-150%) rotate(-20deg)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "shimmer": "shimmer 3s linear infinite",
        "glow": "glow 2s ease-in-out infinite",
        "slide-up": "slide-up 0.4s ease-out forwards",
        "card-out-right": "card-out-right 0.5s ease-out forwards",
        "card-out-left": "card-out-left 0.5s ease-out forwards",
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        widest: "0.15em",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
