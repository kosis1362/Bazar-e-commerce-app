// Open Fashion - Minimalist Design Theme
export const Colors = {
  primary: "#000000", // Black - main brand color
  primaryDark: "#1A1A1A",
  primaryLight: "#333333",
  secondary: "#DD8560", // Warm terracotta accent
  secondaryLight: "#E8A98A",
  accent: "#DD8560", // Terracotta accent

  // Background colors
  background: "#FFFFFF",
  backgroundDark: "#F5F5F5",
  surface: "#FAFAFA",

  // Text colors
  text: "#000000",
  textLight: "#555555",
  textWhite: "#FFFFFF",
  textMuted: "#888888",
  textGray: "#A0A0A0",

  // Status colors
  success: "#2E7D32",
  error: "#C62828",
  warning: "#F9A825",
  info: "#1565C0",

  // Other
  border: "#E8E8E8",
  borderLight: "#F0F0F0",
  shadow: "rgba(0, 0, 0, 0.08)",
  overlay: "rgba(0, 0, 0, 0.4)",

  // Gradient colors (subtle)
  gradientStart: "#000000",
  gradientEnd: "#333333",

  // Fashion specific
  gold: "#C9A86C",
  nude: "#E5D3C8",
  blush: "#F4E1D2",
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const FontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 22,
  xxl: 28,
  xxxl: 34,
  display: 42,
};

// Typography weights for Open Fashion aesthetic
export const FontWeights = {
  light: "300" as const,
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};

// Letter spacing for elegant typography
export const LetterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 1,
  wider: 2,
  widest: 4,
};
