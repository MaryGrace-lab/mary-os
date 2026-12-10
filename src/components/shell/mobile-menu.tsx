"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { NavLinks } from "./nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="flex size-9 items-center justify-center rounded-lg text-soft-purple transition-colors hover:bg-dark-violet hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Modules">
        <nav aria-label="Modules">
          <NavLinks onNavigate={() => setOpen(false)} />
        </nav>
      </Dialog>
    </>
  );
}
