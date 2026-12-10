import { DEFAULT_THEME, THEME_KEY, themeColours } from "@/lib/theme";

const customThemes = Object.keys(themeColours).filter((theme) => theme !== DEFAULT_THEME);

// Runs before first paint (see the root layout). The universe colour lasts for one visit
// (browser session): it is restored without a flash on reloads, and every new visit that
// starts at "/" opens the colour gateway again. Deep links like /resume open immediately.
export const bootScript = `try{var d=document.documentElement,t=sessionStorage.getItem("${THEME_KEY}");if(${JSON.stringify(customThemes)}.indexOf(t)>-1)d.dataset.theme=t;if(t||location.pathname!=="/")d.dataset.booted=""}catch(e){document.documentElement.dataset.booted=""}`;

const listeners = new Set<() => void>();

export function subscribeToBoot(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function hasBooted(): boolean {
  return document.documentElement.dataset.booted !== undefined;
}

export function markBooted() {
  document.documentElement.dataset.booted = "";
  listeners.forEach((listener) => listener());
}
