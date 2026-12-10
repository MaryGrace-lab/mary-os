"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

const bootLines = [
  { text: "Initializing MARY.OS core...", delay: "[animation-delay:200ms]" },
  { text: `Loading profile: ${profile.name}`, delay: "[animation-delay:650ms]" },
  { text: "Mounting modules: projects, skills, journey, terminal", delay: "[animation-delay:1100ms]" },
  { text: "Establishing secure interface...", delay: "[animation-delay:1550ms]" },
  { text: "System ready.", delay: "[animation-delay:2000ms]" },
];

type BootOverlayProps = {
  onFinish: () => void;
};

export function BootOverlay({ onFinish }: BootOverlayProps) {
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    skipRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onFinish();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onFinish]);

  return (
    <div
      data-boot-overlay
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-title"
      className="fixed inset-0 z-50 flex flex-col bg-void"
    >
      <div className="flex justify-end p-4 sm:p-6">
        <Button ref={skipRef} variant="ghost" onClick={onFinish}>
          Skip intro
        </Button>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-6 pb-24">
        <p
          id="boot-title"
          className="animate-fade-in font-heading text-5xl font-bold tracking-tight sm:text-6xl"
        >
          MARY<span className="text-electric-violet">.</span>OS
        </p>

        <ul className="flex flex-col gap-2 font-mono text-sm text-soft-purple">
          {bootLines.map((line) => (
            <li key={line.text} className={`animate-fade-in ${line.delay}`}>
              <span aria-hidden="true" className="text-electric-violet">
                &gt;{" "}
              </span>
              {line.text}
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="h-1 overflow-hidden rounded-full bg-dark-violet"
        >
          <div className="h-full origin-left animate-boot-progress bg-electric-violet" />
        </div>

        <div className="flex animate-slide-up flex-col items-start gap-4 [animation-delay:2400ms]">
          <p className="text-lilac/80">
            Welcome. I&apos;m the digital interface of {profile.name}.
          </p>
          <Button onClick={onFinish}>Enter MARY.OS</Button>
        </div>
      </div>
    </div>
  );
}
