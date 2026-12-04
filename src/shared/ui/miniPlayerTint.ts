// Mini-player colour from its artwork (D9), like the centre card on Home:
// the same OKLCH palette (coverPalette.ts), applied as two CSS variables on
// the mini-player card. Palettes are cached by artwork URL, so a screen that
// mounts a mini-player for an artwork seen before paints it tinted in the
// first frame (the ref callback), with no flash of the neutral fill.

import type { SyntheticEvent } from "react";
import { paletteFromImage, type CoverPalette } from "./coverPalette";

const palettes = new Map<string, CoverPalette>();

function apply(image: HTMLImageElement, palette: CoverPalette) {
  const card = image.closest<HTMLElement>("[data-mini-player]");
  // Deep tone at the artwork end, the mid tone at Play: white text stays
  // readable on both (lightness 0.41 at most).
  card?.style.setProperty("--mini-from", palette.middle);
  card?.style.setProperty("--mini-to", palette.bottom);
}

function tint(image: HTMLImageElement) {
  const key = image.currentSrc || image.src;
  let palette = palettes.get(key);
  if (!palette && image.complete && image.naturalWidth > 0) {
    palette = paletteFromImage(image);
    palettes.set(key, palette);
  }
  if (palette) apply(image, palette);
}

/** Ref callback on the artwork: tints at once when the palette is known. */
export function tintMiniPlayerRef(image: HTMLImageElement | null) {
  if (image) tint(image);
}

/** onLoad of the artwork: a new cover arrived, tint from it. */
export function tintMiniPlayerOnLoad(event: SyntheticEvent<HTMLImageElement>) {
  tint(event.currentTarget);
}
