import { useEffect, useState } from "react";
import {
  neutralPalette,
  paletteFromImage,
  type CoverPalette,
} from "@/shared/ui/coverPalette";

/**
 * Loads each cover once and extracts its palette. Returns what has loaded so
 * far, by image URL; callers fall back to the neutral palette meanwhile.
 * Empty sources (system cards) are skipped. The colours are read only after
 * the picture is decoded: iOS draws an undecoded one as blank, which would
 * leave the cover grey.
 */
export function useCoverPalettes(sources: string[]) {
  const [palettes, setPalettes] = useState<Record<string, CoverPalette>>({});
  const key = sources.join("|");

  useEffect(() => {
    let cancelled = false;
    const load = async (source: string) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      if (cancelled) return;
      let palette: CoverPalette;
      try {
        palette = paletteFromImage(image);
      } catch {
        palette = neutralPalette();
      }
      setPalettes((loaded) =>
        loaded[source] ? loaded : { ...loaded, [source]: palette },
      );
    };
    for (const source of new Set(key.split("|"))) {
      // A picture that fails to load keeps the neutral palette.
      if (source) load(source).catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [key]);

  return palettes;
}
