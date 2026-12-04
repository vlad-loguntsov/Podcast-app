// Colour from a cover (hi-fi home v15: extract + harmonize). Pure helpers used
// by Home, Team and Onboarding to tint the hero background, the centre deck
// card and Play in one hue taken from the selected artwork.
//
// The cover is drawn at 48×48, every pixel is binned by OKLCH hue (weighted by
// chroma² × lightness²), and the strongest hue becomes four tones plus an
// accent. A cover without colour falls back to neutral tones built from the
// theme's card token, so no colour is hard-coded here.

export type CoverPalette = {
  /** Four tones, deep to light: the hero mesh gradient. */
  tones: [string, string, string, string];
  /** Centre-card gradient stops (tone 3, tone 4, tone 2). */
  middle: string;
  top: string;
  bottom: string;
  /** Play button fill and the card glow. */
  accent: string;
};

type Rgb = [number, number, number];

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
const toGamma = (channel: number) =>
  channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;

/** sRGB 0–255 → [lightness, chroma, hue°]. */
export function rgbToOklch([red, green, blue]: Rgb): Rgb {
  const [linR, linG, linB] = [red, green, blue].map((value) =>
    toLinear(value / 255),
  );
  const long = Math.cbrt(
    0.4122214708 * linR + 0.5363325363 * linG + 0.0514459929 * linB,
  );
  const medium = Math.cbrt(
    0.2119034982 * linR + 0.6806995451 * linG + 0.1073969566 * linB,
  );
  const short = Math.cbrt(
    0.0883024619 * linR + 0.2817188376 * linG + 0.6299787005 * linB,
  );
  const lightness =
    0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  const axisA =
    1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const axisB =
    0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
  return [
    lightness,
    Math.hypot(axisA, axisB),
    ((Math.atan2(axisB, axisA) * 180) / Math.PI + 360) % 360,
  ];
}

function oklchToLinear(lightness: number, chroma: number, hue: number): Rgb {
  const axisA = chroma * Math.cos((hue * Math.PI) / 180);
  const axisB = chroma * Math.sin((hue * Math.PI) / 180);
  const long = (lightness + 0.3963377774 * axisA + 0.2158037573 * axisB) ** 3;
  const medium = (lightness - 0.1055613458 * axisA - 0.0638541728 * axisB) ** 3;
  const short = (lightness - 0.0894841775 * axisA - 1.291485548 * axisB) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ];
}

const inGamut = (rgb: Rgb) =>
  rgb.every((value) => value >= -0.0005 && value <= 1.0005);

/** OKLCH → hex, reducing chroma until the colour fits sRGB. */
export function oklchToHex(lightness: number, chroma: number, hue: number) {
  let reduced = chroma;
  let rgb = oklchToLinear(lightness, reduced, hue);
  while (!inGamut(rgb) && reduced > 0) {
    reduced -= 0.005;
    rgb = oklchToLinear(lightness, reduced, hue);
  }
  return (
    "#" +
    rgb
      .map((value) =>
        Math.round(Math.min(1, Math.max(0, toGamma(Math.max(0, value)))) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/** Hex → [0–1, 0–1, 0–1] for colour tweening. */
export const hexToUnit = (hex: string): Rgb =>
  [0, 2, 4].map(
    (offset) => parseInt(hex.slice(1 + offset, 3 + offset), 16) / 255,
  ) as Rgb;

/** [0–1 ×3] → hex. */
export const unitToHex = (rgb: Rgb) =>
  "#" +
  rgb
    .map((value) =>
      Math.round(Math.min(1, Math.max(0, value)) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

function paletteFromHue(hue: number, chroma = 1): CoverPalette {
  const tones: CoverPalette["tones"] = [
    oklchToHex(0.15, 0.035 * chroma, hue),
    oklchToHex(0.27, 0.09 * chroma, hue),
    oklchToHex(0.41, 0.14 * chroma, hue),
    oklchToHex(0.56, 0.15 * chroma, hue),
  ];
  return {
    tones,
    middle: tones[2],
    top: tones[3],
    bottom: tones[1],
    accent: oklchToHex(0.64, 0.16 * chroma, hue),
  };
}

/**
 * Neutral palette from the theme: the hue of the `--card` token (an oklch
 * value in theme.css) with almost no chroma. Used for system cards and covers
 * without colour, and before a cover has loaded.
 */
export function neutralPalette(): CoverPalette {
  let hue = 285;
  if (typeof document !== "undefined") {
    const token = getComputedStyle(document.documentElement)
      .getPropertyValue("--card")
      .trim();
    const numbers = token.match(/-?\d*\.?\d+/g)?.map(Number) ?? [];
    if (numbers.length >= 3 && Number.isFinite(numbers[2])) hue = numbers[2];
  }
  const tones: CoverPalette["tones"] = [
    oklchToHex(0.16, 0.008, hue),
    oklchToHex(0.23, 0.012, hue),
    oklchToHex(0.3, 0.016, hue),
    oklchToHex(0.4, 0.02, hue),
  ];
  return {
    tones,
    middle: tones[2],
    top: tones[3],
    bottom: tones[1],
    accent: oklchToHex(0.46, 0.025, hue),
  };
}

/** Strongest hue of a loaded image, or the neutral palette if it has no colour. */
export function paletteFromImage(image: HTMLImageElement): CoverPalette {
  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 48;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return neutralPalette();
  context.drawImage(image, 0, 0, 48, 48);
  const pixels = context.getImageData(0, 0, 48, 48).data;
  const bins = Array.from({ length: 24 }, () => 0);
  for (let i = 0; i < pixels.length; i += 4) {
    const [lightness, chroma, hue] = rgbToOklch([
      pixels[i],
      pixels[i + 1],
      pixels[i + 2],
    ]);
    if (chroma < 0.03 || lightness < 0.12 || lightness > 0.95) continue;
    bins[Math.floor(hue / 15) % 24] += chroma * chroma * lightness * lightness;
  }
  const best = bins.reduce(
    (top, weight, index) => (weight > bins[top] ? index : top),
    0,
  );
  if (bins[best] < 0.002) return neutralPalette();
  return paletteFromHue(best * 15 + 7.5);
}
