import { colourNames, type ColourName } from "@/lib/colour";

export type ThemeId = ColourName;

export const DEFAULT_THEME: ThemeId = "purple";
export const THEME_KEY = "maryos:theme";

/** Display colours for each universe; the full palettes live in globals.css. */
export const themeColours: Record<ThemeId, string> = {
  red: "#f9052b",
  orange: "#f5810f",
  yellow: "#f5ce0d",
  green: "#11c55d",
  blue: "#077ef0",
  purple: "#7c3aed",
  pink: "#f72fa7",
};

export function isThemeId(value: unknown): value is ThemeId {
  return colourNames.includes(value as ThemeId);
}

const listeners = new Set<() => void>();

export function subscribeToTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getTheme(): ThemeId {
  const theme = document.documentElement.dataset.theme;
  return isThemeId(theme) ? theme : DEFAULT_THEME;
}

/** Sets the universe on <html>; the matching palette in globals.css takes over. */
export function setThemeAttribute(theme: ThemeId) {
  const root = document.documentElement;
  if (theme === DEFAULT_THEME) delete root.dataset.theme;
  else root.dataset.theme = theme;
}

export function notifyThemeChange() {
  listeners.forEach((listener) => listener());
}
