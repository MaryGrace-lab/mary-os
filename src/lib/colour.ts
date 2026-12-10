export const colourNames = ["red", "orange", "yellow", "green", "blue", "purple", "pink"] as const;

export type ColourName = (typeof colourNames)[number];

export function rgbToHsv(r: number, g: number, b: number) {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const delta = max - Math.min(red, green, blue);

  let hue = 0;
  if (delta > 0) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
  }

  return {
    h: (hue * 60 + 360) % 360,
    s: max === 0 ? 0 : delta / max,
    v: max,
  };
}

// Pale, grey and dark pixels carry no reliable hue, so they are ignored.
export function classifyPixel(h: number, s: number, v: number): ColourName | null {
  if (s < 0.3 || v < 0.2) return null;
  if (h < 12 || h >= 345) return "red";
  if (h < 40) return "orange";
  if (h < 70) return "yellow";
  if (h < 165) return "green";
  if (h < 255) return "blue";
  if (h < 290) return "purple";
  return "pink";
}

/** Share of the sampled pixels that must agree before a colour is reported. */
const MIN_SHARE = 0.35;

// Each pixel votes for a colour; the winner must cover enough of the region.
export function detectColour(pixels: Uint8ClampedArray): ColourName | null {
  const counts = new Map<ColourName, number>();

  for (let i = 0; i < pixels.length; i += 4) {
    const { h, s, v } = rgbToHsv(pixels[i], pixels[i + 1], pixels[i + 2]);
    const colour = classifyPixel(h, s, v);
    if (colour) counts.set(colour, (counts.get(colour) ?? 0) + 1);
  }

  let winner: ColourName | null = null;
  let best = 0;
  for (const [colour, count] of counts) {
    if (count > best) {
      winner = colour;
      best = count;
    }
  }

  return best / (pixels.length / 4) >= MIN_SHARE ? winner : null;
}
