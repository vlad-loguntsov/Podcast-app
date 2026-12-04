import { useEffect, useState } from "react";

/**
 * Accent of the Play button, taken from the cover (the Home hi-fi idea, simple
 * version): the dominant hue of the artwork, snapped to the nearest brand chart
 * colour so the colour still comes from theme tokens. Covers with no colour
 * get the neutral light accent.
 */
const ACCENTS = [
  { hue: 355, className: "[--play-accent:var(--chart-1)]" },
  { hue: 291, className: "[--play-accent:var(--chart-2)]" },
  { hue: 258, className: "[--play-accent:var(--chart-3)]" },
  { hue: 50, className: "[--play-accent:var(--chart-4)]" },
  { hue: 169, className: "[--play-accent:var(--chart-5)]" },
];
const NEUTRAL = "[--play-accent:var(--foreground)]";
const SAMPLE = 32;
const BINS = 24;

const toLinear = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

/** sRGB 0–255 → OKLCH lightness, chroma, hue (degrees). */
function toOklch(red: number, green: number, blue: number) {
  const [lr, lg, lb] = [red, green, blue].map((value) => toLinear(value / 255));
  const long = Math.cbrt(
    0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb,
  );
  const medium = Math.cbrt(
    0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb,
  );
  const short = Math.cbrt(
    0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb,
  );
  const lightness =
    0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  const axisA =
    1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const axisB =
    0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
  const hue = (Math.atan2(axisB, axisA) * 180) / Math.PI;
  return {
    lightness,
    chroma: Math.hypot(axisA, axisB),
    hue: hue < 0 ? hue + 360 : hue,
  };
}

const hueDistance = (first: number, second: number) => {
  const gap = Math.abs(first - second) % 360;
  return gap > 180 ? 360 - gap : gap;
};

function accentOf(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = SAMPLE;
  canvas.height = SAMPLE;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return NEUTRAL;
  context.drawImage(image, 0, 0, SAMPLE, SAMPLE);
  const pixels = context.getImageData(0, 0, SAMPLE, SAMPLE).data;
  const weights = new Array<number>(BINS).fill(0);
  for (let i = 0; i < pixels.length; i += 4) {
    const { lightness, chroma, hue } = toOklch(
      pixels[i],
      pixels[i + 1],
      pixels[i + 2],
    );
    if (chroma < 0.03 || lightness < 0.12 || lightness > 0.95) continue;
    weights[Math.floor(hue / (360 / BINS)) % BINS] +=
      chroma * chroma * lightness * lightness;
  }
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const top = weights.indexOf(Math.max(...weights));
  if (!total || weights[top] < 0.002) return NEUTRAL;
  const hue = (top + 0.5) * (360 / BINS);
  return ACCENTS.reduce((best, accent) =>
    hueDistance(accent.hue, hue) < hueDistance(best.hue, hue) ? accent : best,
  ).className;
}

/** Sets --play-accent, the fill of Button `accent`, for this cover. */
export function useCoverAccent(cover?: string) {
  const [result, setResult] = useState<{ cover: string; className: string }>();
  useEffect(() => {
    if (!cover) return;
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (active) setResult({ cover, className: accentOf(image) });
    };
    image.src = cover;
    return () => {
      active = false;
    };
  }, [cover]);
  return result && result.cover === cover ? result.className : NEUTRAL;
}
