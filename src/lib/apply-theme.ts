"use client";

import { flushSync } from "react-dom";
import { notifyThemeChange, setThemeAttribute, THEME_KEY, type ThemeId } from "@/lib/theme";

/**
 * Keeps the visitor's universe for this visit and recolours the site. Where the browser supports
 * view transitions, the new colour bursts outward from the centre of the screen.
 * `alongside` runs inside the same transition, e.g. to close the gateway.
 */
export function applyTheme(theme: ThemeId, alongside?: () => void) {
  try {
    sessionStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the colour still applies for this visit.
  }

  const update = () => {
    setThemeAttribute(theme);
    flushSync(() => {
      alongside?.();
      notifyThemeChange();
    });
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.themeShift = "";
  document.startViewTransition(update).finished.finally(() => {
    delete root.dataset.themeShift;
  });
}
