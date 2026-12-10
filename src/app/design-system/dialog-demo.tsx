"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

export function DialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="System message"
        description="Close with Esc, the × button, or by clicking outside."
      >
        <p className="text-sm text-lilac/80">
          Keyboard focus stays inside this window until it closes.
        </p>
        <div className="flex justify-end">
          <Button onClick={() => setOpen(false)}>Got it</Button>
        </div>
      </Dialog>
    </>
  );
}
