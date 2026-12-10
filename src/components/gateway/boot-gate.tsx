"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { hasBooted, markBooted, subscribeToBoot } from "@/lib/boot-session";
import { BootOverlay } from "./boot-overlay";

// null on the server: the overlay is rendered into the HTML, and the inline
// boot script hides it with CSS for visitors who have already booted.
function getServerBooted() {
  return null;
}

export function BootGate({ children }: { children: ReactNode }) {
  const booted = useSyncExternalStore(subscribeToBoot, hasBooted, getServerBooted);

  return (
    <>
      {booted !== true && <BootOverlay onFinish={markBooted} />}
      <div inert={booted === false} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
