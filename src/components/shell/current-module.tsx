"use client";

import { usePathname } from "next/navigation";
import { isModuleActive, modules } from "@/data/modules";

export function CurrentModule() {
  const pathname = usePathname();
  const current = modules.find((item) => isModuleActive(item.href, pathname));

  if (!current) return null;

  return (
    <span className="hidden font-mono text-sm text-soft-purple sm:inline">
      <span aria-hidden="true">/ </span>
      {current.label.toLowerCase()}
    </span>
  );
}
