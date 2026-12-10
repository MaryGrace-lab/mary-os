const BOOT_KEY = "maryos:booted";

// Runs before first paint (see the root layout). The boot sequence only plays
// when a session starts on "/", so deep links like /resume open immediately.
export const bootScript = `try{var k="${BOOT_KEY}";if(sessionStorage.getItem(k)||location.pathname!=="/"){sessionStorage.setItem(k,"1");document.documentElement.dataset.booted=""}}catch(e){document.documentElement.dataset.booted=""}`;

const listeners = new Set<() => void>();

export function subscribeToBoot(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function hasBooted(): boolean {
  try {
    return sessionStorage.getItem(BOOT_KEY) === "1";
  } catch {
    return true;
  }
}

export function markBooted() {
  try {
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch {
    // Storage can be blocked; the boot still ends for this page view.
  }
  document.documentElement.dataset.booted = "";
  listeners.forEach((listener) => listener());
}
