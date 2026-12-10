"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isModuleActive, modules } from "@/data/modules";
import { cn } from "@/lib/cn";

type NavLinksProps = {
  onNavigate?: () => void;
};

export function NavLinks({ onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-1">
      {modules.map(({ id, href, label, icon: Icon }) => {
        const active = isModuleActive(href, pathname);
        return (
          <li key={id}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac",
                active
                  ? "bg-dark-violet text-lilac"
                  : "text-soft-purple hover:bg-dark-violet/50 hover:text-lilac",
              )}
            >
              <Icon
                aria-hidden="true"
                className={cn("size-4", active && "text-electric-violet")}
              />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
