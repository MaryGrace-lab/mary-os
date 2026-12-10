"use client";

import dynamic from "next/dynamic";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Camera as CameraIcon, Palette } from "lucide-react";
import { ColourPicker } from "@/components/colour/colour-picker";
import { ColourScanner } from "@/components/colour/colour-scanner";
import { Button } from "@/components/ui/button";
import { OrbFallback } from "@/components/universe/orb-fallback";
import { profile } from "@/data/profile";
import { useCamera } from "@/hooks/use-camera";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { markBooted } from "@/lib/boot-session";
import { applyTheme } from "@/lib/apply-theme";
import { DEFAULT_THEME, themeColours, type ThemeId } from "@/lib/theme";

const OrbScene = dynamic(() => import("@/components/universe/orb-scene").then((module) => module.OrbScene), {
  ssr: false,
  loading: () => <OrbFallback colour={themeColours[DEFAULT_THEME]} />,
});

/** Time the orb spends bursting before the new colour floods the site. */
const SUPERNOVA_MS = 900;

const bootLines = [
  { text: "Initializing MARY.OS core...", delay: "[animation-delay:150ms]" },
  { text: `Loading profile: ${profile.name}`, delay: "[animation-delay:500ms]" },
  { text: "Universe ready. Awaiting your colour.", delay: "[animation-delay:850ms]" },
];

type Phase = "intro" | "camera" | "picking" | "transforming";

export function ColourGateway() {
  const camera = useCamera();
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("intro");
  const [preview, setPreview] = useState<ThemeId | null>(null);
  const [chosen, setChosen] = useState<ThemeId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const orbColour = themeColours[chosen ?? preview ?? DEFAULT_THEME];

  useEffect(() => {
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, [phase]);

  useEffect(() => {
    if (phase !== "transforming" || !chosen) return;
    const theme = chosen;
    const timer = window.setTimeout(() => applyTheme(theme, markBooted), reducedMotion ? 0 : SUPERNOVA_MS);
    return () => window.clearTimeout(timer);
  }, [phase, chosen, reducedMotion]);

  const skip = () => {
    if (phase === "transforming") return;
    camera.stop();
    applyTheme(DEFAULT_THEME, markBooted);
  };

  const onEscape = useEffectEvent(skip);
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onEscape();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const choose = (theme: ThemeId) => {
    setChosen(theme);
    setPhase("transforming");
  };

  const startCamera = () => {
    setPhase("camera");
    camera.start();
  };

  const backToIntro = () => {
    camera.stop();
    setPreview(null);
    setPhase("intro");
  };

  return (
    <div
      data-boot-overlay
      role="dialog"
      aria-modal="true"
      aria-labelledby="gateway-title"
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-void"
    >
      {reducedMotion === false ? (
        <div className="absolute inset-0">
          <OrbScene colour={orbColour} exploding={phase === "transforming"} />
        </div>
      ) : (
        <OrbFallback colour={orbColour} />
      )}

      <div className="relative flex items-center justify-between p-4 sm:p-6">
        <p id="gateway-title" className="font-heading text-xl font-bold tracking-tight">
          MARY<span style={{ color: orbColour }}>.</span>OS
        </p>
        {phase !== "transforming" && (
          <Button variant="ghost" onClick={skip}>
            Skip
          </Button>
        )}
      </div>

      <div
        ref={panelRef}
        className="relative mt-auto flex w-full flex-col items-center gap-6 px-6 pb-12 sm:pb-16"
      >
        {phase === "intro" && (
          <>
            <ul className="flex flex-col items-center gap-1 font-mono text-xs text-soft-purple sm:text-sm">
              {bootLines.map((line) => (
                <li key={line.text} className={`animate-fade-in ${line.delay}`}>
                  {line.text}
                </li>
              ))}
            </ul>
            <div className="flex animate-slide-up flex-col items-center gap-5 text-center [animation-delay:1100ms]">
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Choose the colour of your universe
              </h1>
              <p className="max-w-md text-lilac/75">
                Point your camera at something colourful, or pick a colour, and MARY.OS will transform around
                it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button onClick={startCamera}>
                  <CameraIcon aria-hidden="true" className="size-4" />
                  Use my camera
                </Button>
                <Button variant="secondary" onClick={() => setPhase("picking")}>
                  <Palette aria-hidden="true" className="size-4" />
                  Pick a colour
                </Button>
              </div>
            </div>
          </>
        )}

        {phase === "camera" && (
          <>
            <ColourScanner camera={camera} onLock={choose} onLiveColour={setPreview} />
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="secondary" onClick={backToIntro}>
                Back
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  camera.stop();
                  setPhase("picking");
                }}
              >
                Pick a colour instead
              </Button>
            </div>
          </>
        )}

        {phase === "picking" && (
          <>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-4xl">Pick your colour</h1>
            <ColourPicker onPick={choose} onPreview={setPreview} />
            <Button variant="ghost" onClick={backToIntro}>
              Back
            </Button>
          </>
        )}

        {phase === "transforming" && chosen && (
          <p role="status" className="font-heading text-2xl font-semibold capitalize">
            Entering the {chosen} universe…
          </p>
        )}
      </div>
    </div>
  );
}
