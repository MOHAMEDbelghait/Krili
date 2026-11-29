/**
 * Krili Design Tokens
 * Centralized source of truth for colors, radii, spacing, and typography.
 * Mirrors src/app/globals.css so JS (cva variants) stays in sync with CSS.
 */

export const kriliColors = {
  // Brand (Forest & Emerald)
  forest: "#14452F",
  emerald: "#1FA44B",
  cream: "#FAFBF9",
  amber: "#E0A83B",
  primary: "#14452F",
  primaryHover: "#177A38",
  primarySoft: "#E2F2E8",
  primaryDisabled: "#C3D8CA",
  primaryText: "#FFFFFF",

  // Backgrounds & surfaces
  background: "#FAFBF9",
  surface: "#FFFFFF",
  surfaceSoft: "#F1F6F2",
  surfaceMuted: "#E7EFE9",
  surfaceDark: "#1F2D27",

  // Typography colors
  textPrimary: "#1E2B24",
  textSecondary: "#55645B",
  textMuted: "#87948B",
  textInverse: "#FFFFFF",
  link: "#14452F",

  // Borders
  border: "#E2E9E4",
  borderSoft: "#EDF1EE",
  borderStrong: "#CBD6CE",

  // Semantic
  success: "#1FA44B",
  successSoft: "#E2F4E9",
  warning: "#8F5E10",
  warningSoft: "#FBF0DA",
  error: "#C74646",
  errorSoft: "#FCECEC",
  info: "#3975A8",
  infoSoft: "#EAF2F9",
} as const;

export const kriliRadius = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  full: "9999px",
} as const;

export const kriliSpacing = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
} as const;

export const kriliTypography = {
  // [size, weight, lineHeight]
  "display-xl": ["40px", "700", "1.1"],
  "display-lg": ["32px", "700", "1.15"],
  "heading-1": ["28px", "650", "1.2"],
  "heading-2": ["24px", "600", "1.25"],
  "heading-3": ["20px", "600", "1.3"],
  title: ["16px", "600", "1.4"],
  "body-large": ["16px", "400", "1.5"],
  body: ["14px", "400", "1.5"],
  caption: ["13px", "400", "1.4"],
  label: ["12px", "600", "1.4"],
  button: ["14px", "600", "1.4"],
} as const;

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const rtlLocales: Locale[] = ["ar"];

export const isRTL = (locale: Locale): boolean => rtlLocales.includes(locale);
