"use client";

import { useEffect, useRef } from "react";
import { CameraOff } from "lucide-react";
import type { Camera, CameraError } from "@/hooks/use-camera";
import { useColourDetection } from "@/hooks/use-colour-detection";
import type { ColourName } from "@/lib/colour";
import { themeColours } from "@/lib/theme";

/** How long a detected colour must be held before it is chosen. */
const HOLD_MS = 1200;

const errorMessages: Record<CameraError, string> = {
  denied: "Camera access was blocked. Allow it from the icon in your address bar, or pick a colour instead.",
  "not-found": "No camera was found on this device. Pick a colour instead.",
  "in-use": "The camera is being used by another app or tab. Close it and try again, or pick a colour instead.",
  unsupported: "This browser cannot share a camera. Pick a colour instead.",
  insecure: "Browsers only allow the camera on secure (https) pages. Pick a colour instead.",
  unknown: "The camera could not start. Try again, or pick a colour instead.",
};

type ColourScannerProps = {
  camera: Camera;
  onLock: (colour: ColourName) => void;
  /** Reports the live colour so a parent can preview it. */
  onLiveColour?: (colour: ColourName | null) => void;
};

// The camera feed is never shown: a hidden <video> only supplies frames to sample.
export function ColourScanner({ camera, onLock, onLiveColour }: ColourScannerProps) {
  const { attachVideo, getVideo, status, error, stop } = camera;
  const lockTimer = useRef<number | undefined>(undefined);
  const active = status === "active";

  const handleColourChange = (next: ColourName | null) => {
    window.clearTimeout(lockTimer.current);
    onLiveColour?.(next);
    if (!next) return;
    lockTimer.current = window.setTimeout(() => {
      stop();
      onLock(next);
    }, HOLD_MS);
  };
  const colour = useColourDetection(getVideo, active, handleColourChange);

  useEffect(() => () => window.clearTimeout(lockTimer.current), []);

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <video
        ref={attachVideo}
        autoPlay
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 size-px opacity-0"
      />

      {status === "error" && error ? (
        <div role="alert" className="flex max-w-md flex-col items-center gap-3">
          <CameraOff aria-hidden="true" className="size-8 text-danger" />
          <p className="text-sm text-lilac/85">{errorMessages[error]}</p>
        </div>
      ) : (
        <>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-soft-purple">
            <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-danger" />
            {status === "starting" ? "Waiting for camera permission…" : "Camera on · scanning"}
          </p>

          <p aria-live="polite" className="font-heading text-2xl font-semibold">
            {colour ? (
              <>
                <span className="capitalize" style={{ color: themeColours[colour] }}>
                  {colour}
                </span>{" "}
                detected · hold steady
              </>
            ) : (
              "Hold a colourful object close to your camera"
            )}
          </p>

          <div aria-hidden="true" className="h-1 w-48 overflow-hidden rounded-full bg-dark-violet">
            {colour && (
              <div
                key={colour}
                className="h-full origin-left animate-boot-progress"
                style={{ backgroundColor: themeColours[colour], animationDuration: `${HOLD_MS}ms` }}
              />
            )}
          </div>

          <p className="max-w-sm text-xs text-lilac/60">
            Fill your camera&apos;s view with one bright colour. The video never leaves your device and is not
            shown, recorded or uploaded.
          </p>
        </>
      )}
    </div>
  );
}
