"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { hasBooted, subscribeToBoot } from "@/lib/boot-session";
import { ColourGateway } from "./colour-gateway";

// null on the server: the gateway is rendered into the HTML, and the inline
// boot script hides it with CSS for returning visitors.
function getServerBooted() {
  return null;
}

export function BootGate({ children }: { children: ReactNode }) {
  const booted = useSyncExternalStore(subscribeToBoot, hasBooted, getServerBooted);

  return (
    <>
      {booted !== true && <ColourGateway />}
      <div inert={booted === false} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
