"use client";

import { useState, useSyncExternalStore } from "react";
import { Camera as CameraIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useCamera } from "@/hooks/use-camera";
import { applyTheme } from "@/lib/apply-theme";
import { DEFAULT_THEME, getTheme, subscribeToTheme, type ThemeId } from "@/lib/theme";
import { ColourPicker } from "./colour-picker";
import { ColourScanner } from "./colour-scanner";

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => null);
  const camera = useCamera();
  const [open, setOpen] = useState(false);
  const [scanning, setScanning] = useState(false);

  const close = () => {
    camera.stop();
    setScanning(false);
    setOpen(false);
  };

  const choose = (next: ThemeId) => {
    applyTheme(next, close);
  };

  const startScan = () => {
    setScanning(true);
    camera.start();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={theme ? `Change universe colour (current: ${theme})` : "Change universe colour"}
        className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-dark-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
      >
        <span aria-hidden="true" className="size-4 animate-glow rounded-full bg-electric-violet" />
      </button>

      <Dialog
        open={open}
        onClose={close}
        title="Universe colour"
        description="Scan a real object with your camera, or pick a colour."
      >
        <div className="flex flex-col gap-6">
          {scanning ? (
            <>
              <ColourScanner camera={camera} onLock={choose} />
              <Button
                variant="secondary"
                onClick={() => {
                  camera.stop();
                  setScanning(false);
                }}
              >
                Back
              </Button>
            </>
          ) : (
            <>
              <ColourPicker selected={theme ?? undefined} onPick={choose} />
              <div className="flex flex-wrap gap-3">
                <Button onClick={startScan}>
                  <CameraIcon aria-hidden="true" className="size-4" />
                  Scan with camera
                </Button>
                {theme !== DEFAULT_THEME && (
                  <Button variant="ghost" onClick={() => choose(DEFAULT_THEME)}>
                    Reset to purple
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </Dialog>
    </>
  );
}
