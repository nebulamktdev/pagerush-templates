import {
  Inter,
  Plus_Jakarta_Sans,
  Manrope,
  DM_Sans,
} from "next/font/google";

// Each font gets its own CSS variable so all 4 can be loaded simultaneously.
// The active font is selected by pointing --font-primary to one of them.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export type FontKey = "modern" | "premium" | "editorial" | "elegant";

export const FONT_MAP: Record<FontKey, ReturnType<typeof Inter>> = {
  modern:    inter,
  premium:   plusJakarta,
  editorial: manrope,
  elegant:   dmSans,
};

/** The CSS variable name each font injects when its class is applied to <html>. */
export const FONT_CSS_VARS: Record<FontKey, string> = {
  modern:    "--font-inter",
  premium:   "--font-jakarta",
  editorial: "--font-manrope",
  elegant:   "--font-dm-sans",
};

/** Human-readable labels shown in the switcher UI. */
export const FONT_LABELS: Record<FontKey, string> = {
  modern:    "Inter",
  premium:   "Jakarta",
  editorial: "Manrope",
  elegant:   "DM Sans",
};

/** Sub-labels shown below the font name. */
export const FONT_SUBLABELS: Record<FontKey, string> = {
  modern:    "Clean & neutral",
  premium:   "Geometric",
  editorial: "Rounded",
  elegant:   "Warm",
};

export const fontKeys: FontKey[] = ["modern", "premium", "editorial", "elegant"];

/** Returns the class string for all 4 fonts so every variable is available. */
export function getAllFontClasses(): string {
  return [inter.variable, plusJakarta.variable, manrope.variable, dmSans.variable].join(" ");
}

// ── Runtime helpers (client-side only) ───────────────────────────────────────
const FONT_STORAGE_KEY = "aurora-font";

export function getStoredFont(): FontKey {
  if (typeof window === "undefined") return "modern";
  return (localStorage.getItem(FONT_STORAGE_KEY) as FontKey) ?? "modern";
}

export function applyFont(key: FontKey): void {
  const cssVar = FONT_CSS_VARS[key];
  document.documentElement.style.setProperty("--font-primary", `var(${cssVar})`);
}

export function setFont(key: FontKey): void {
  localStorage.setItem(FONT_STORAGE_KEY, key);
  applyFont(key);
}
