export type AccentColor = "blue" | "green" | "purple" | "dark";

type ThemeVars = {
  "--accent": string;
  "--accent-hover": string;
  "--accent-muted": string;
  "--accent-foreground": string;
};

export const THEMES: Record<AccentColor, ThemeVars> = {
  blue: {
    "--accent": "#3B82F6",
    "--accent-hover": "#2563EB",
    "--accent-muted": "rgba(59,130,246,0.15)",
    "--accent-foreground": "#FFFFFF",
  },
  green: {
    "--accent": "#22C55E",
    "--accent-hover": "#16A34A",
    "--accent-muted": "rgba(34,197,94,0.15)",
    "--accent-foreground": "#FFFFFF",
  },
  purple: {
    "--accent": "#A855F7",
    "--accent-hover": "#9333EA",
    "--accent-muted": "rgba(168,85,247,0.15)",
    "--accent-foreground": "#FFFFFF",
  },
  dark: {
    "--accent": "#F59E0B",
    "--accent-hover": "#D97706",
    "--accent-muted": "rgba(245,158,11,0.15)",
    "--accent-foreground": "#0D1117",
  },
};

const STORAGE_KEY = "aurora-accent";

export const ACCENT_LABELS: Record<AccentColor, string> = {
  blue: "Azul",
  green: "Verde",
  purple: "Roxo",
  dark: "Âmbar",
};

export const ACCENT_DOT_COLORS: Record<AccentColor, string> = {
  blue: "#3B82F6",
  green: "#22C55E",
  purple: "#A855F7",
  dark: "#F59E0B",
};

export const accentColors: AccentColor[] = ["blue", "green", "purple", "dark"];

export function getStoredTheme(): AccentColor {
  if (typeof window === "undefined") return "blue";
  return (localStorage.getItem(STORAGE_KEY) as AccentColor) ?? "blue";
}

export function applyTheme(accent: AccentColor): void {
  const vars = THEMES[accent];
  const root = document.documentElement;
  (Object.entries(vars) as [string, string][]).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

export function setTheme(accent: AccentColor): void {
  localStorage.setItem(STORAGE_KEY, accent);
  applyTheme(accent);
}
