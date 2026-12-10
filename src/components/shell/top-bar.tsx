import Link from "next/link";
import { ThemeSwitcher } from "@/components/colour/theme-switcher";
import { CurrentModule } from "./current-module";
import { MobileMenu } from "./mobile-menu";
import { SystemClock } from "./system-clock";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-dark-violet bg-void/80 px-4 backdrop-blur-md sm:px-6 print:hidden">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="rounded-md font-heading text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
        >
          MARY<span className="text-electric-violet">.</span>OS
        </Link>
        <CurrentModule />
      </div>
      <div className="flex items-center gap-3">
        <SystemClock />
        <ThemeSwitcher />
        <MobileMenu />
      </div>
    </header>
  );
}
