"use client";

import { colourNames } from "@/lib/colour";
import { cn } from "@/lib/cn";
import { themeColours, type ThemeId } from "@/lib/theme";

type ColourPickerProps = {
  selected?: ThemeId;
  onPick: (theme: ThemeId) => void;
  /** Called while a colour is hovered or focused, and with null when it is left. */
  onPreview?: (theme: ThemeId | null) => void;
};

export function ColourPicker({ selected, onPick, onPreview }: ColourPickerProps) {
  return (
    <ul className="grid grid-cols-4 gap-3 sm:grid-cols-7" aria-label="Universe colours">
      {colourNames.map((colour) => (
        <li key={colour}>
          <button
            type="button"
            aria-pressed={selected === undefined ? undefined : selected === colour}
            onClick={() => onPick(colour)}
            onPointerEnter={() => onPreview?.(colour)}
            onPointerLeave={() => onPreview?.(null)}
            onFocus={() => onPreview?.(colour)}
            onBlur={() => onPreview?.(null)}
            className="group flex w-full flex-col items-center gap-2 rounded-xl p-2 text-xs capitalize text-lilac/80 transition-colors hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-10 rounded-full ring-2 ring-offset-2 ring-offset-void transition-transform group-hover:scale-110",
                selected === colour ? "ring-lilac" : "ring-transparent",
              )}
              style={{ backgroundColor: themeColours[colour], boxShadow: `0 0 18px ${themeColours[colour]}` }}
            />
            {colour}
          </button>
        </li>
      ))}
    </ul>
  );
}
