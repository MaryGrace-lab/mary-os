import { NavLinks } from "./nav-links";

export function Dock() {
  return (
    <nav
      aria-label="Modules"
      className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-dark-violet p-4 lg:block print:hidden"
    >
      <p className="mb-3 px-3 font-mono text-xs uppercase tracking-widest text-soft-purple/70">
        Modules
      </p>
      <NavLinks />
    </nav>
  );
}
