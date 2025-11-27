export const theme = {
  colors: {
    background: "#000000",
    surface: "#0f0f0f",
    panel: "#161616",
    border: "rgba(255,255,255,0.08)",
    gold: "#d4af37",
    goldLight: "#f1c45e",
    goldDim: "#8b7228",
    cream: "#f5f0dc",
    accent: "#8a7b5a",
    danger: "#ff4d4f",
    success: "#4ade80",
  },
  fonts: {
    sans: '"Inter", "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    serif: '"Playfair Display", serif',
  },
  radii: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
  shadows: {
    subtle: "0 12px 40px rgba(0,0,0,0.35)",
    glow: "0 0 30px rgba(212, 175, 55, 0.35)",
  },
};

export type Theme = typeof theme;

