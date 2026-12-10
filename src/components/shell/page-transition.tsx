import { ViewTransition, type ReactNode } from "react";

// Must wrap content inside each page, not the layout: layouts persist across
// navigations, so their enter and exit animations would never run.
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
