"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { detectColour, type ColourName } from "@/lib/colour";

const SAMPLE_SIZE = 32;
const SAMPLE_INTERVAL_MS = 100;
/** A colour must hold for this long before it counts, so readings do not flicker. */
const STABLE_MS = 500;
/** Share of the shorter video edge sampled. Large, because visitors cannot see a preview to aim with. */
const SAMPLE_SHARE = 0.6;

export function useColourDetection(
  getVideo: () => HTMLVideoElement | null,
  active: boolean,
  onColourChange?: (colour: ColourName | null) => void,
) {
  const [colour, setColour] = useState<ColourName | null>(null);
  const notifyChange = useEffectEvent((next: ColourName | null) => onColourChange?.(next));

  useEffect(() => {
    if (!active) return;

    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_SIZE;
    canvas.height = SAMPLE_SIZE;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    // undefined until the first stable reading, so a restart never keeps a stale colour.
    let reported: ColourName | null | undefined;
    let candidate: ColourName | null = null;
    let candidateSince = 0;

    const sample = () => {
      const video = getVideo();
      if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;

      const side = Math.min(video.videoWidth, video.videoHeight) * SAMPLE_SHARE;
      const x = (video.videoWidth - side) / 2;
      const y = (video.videoHeight - side) / 2;
      context.drawImage(video, x, y, side, side, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const next = detectColour(context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data);

      const now = performance.now();
      if (next !== candidate) {
        candidate = next;
        candidateSince = now;
        return;
      }
      if (now - candidateSince < STABLE_MS || next === reported) return;

      reported = next;
      setColour(next);
      notifyChange(next);
    };

    const timer = window.setInterval(sample, SAMPLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [active, getVideo]);

  return active ? colour : null;
}
