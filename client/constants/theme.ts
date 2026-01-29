import { Platform } from "react-native";

const primaryGreen = "#4CAF50";
const secondaryCyan = "#03DAC6";

export const Colors = {
  light: {
    text: "#1F1F1F",
    textSecondary: "#5F5F5F",
    buttonText: "#000000",
    tabIconDefault: "#687076",
    tabIconSelected: primaryGreen,
    link: primaryGreen,
    primary: primaryGreen,
    secondary: secondaryCyan,
    backgroundRoot: "#FAFAFA",
    backgroundDefault: "#F5F5F5",
    backgroundSecondary: "#EEEEEE",
    backgroundTertiary: "#E0E0E0",
    surfaceVariant: "#E8E8E8",
    error: "#B00020",
    success: primaryGreen,
    divider: "#E0E0E0",
    codeBackground: "#2C2C2C",
    codeText: "#E0E0E0",
  },
  dark: {
    text: "#E0E0E0",
    textSecondary: "#9E9E9E",
    buttonText: "#000000",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: primaryGreen,
    link: primaryGreen,
    primary: primaryGreen,
    secondary: secondaryCyan,
    backgroundRoot: "#121212",
    backgroundDefault: "#1E1E1E",
    backgroundSecondary: "#252525",
    backgroundTertiary: "#2C2C2C",
    surfaceVariant: "#2C2C2C",
    error: "#CF6679",
    success: primaryGreen,
    divider: "#333333",
    codeBackground: "#1A1A1A",
    codeText: "#E0E0E0",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  full: 9999,
};

export const Typography = {
  display: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "500" as const,
  },
  headline: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "500" as const,
  },
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500" as const,
  },
  code: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "RobotoMono_400Regular",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "RobotoMono_400Regular",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "'Roboto Mono', SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const CategoryColors: Record<string, string> = {
  basics: "#4CAF50",
  networking: "#2196F3",
  "package-management": "#FF9800",
  "file-system": "#9C27B0",
  advanced: "#F44336",
};

export const DifficultyColors: Record<string, string> = {
  beginner: "#4CAF50",
  intermediate: "#FF9800",
  advanced: "#F44336",
};
