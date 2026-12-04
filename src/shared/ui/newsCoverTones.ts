import type { NewsCoverTone } from "./NewsCover.types";

// Team-colour wash of a generated news cover, per chart token. Full class
// strings so Tailwind sees them. Strong in the top-left corner, gone by the
// bottom-right, so white text and the crest stay readable on every tone.
export const newsCoverToneClasses: Record<NewsCoverTone, string> = {
  1: "from-chart-1/75 via-chart-1/30",
  2: "from-chart-2/75 via-chart-2/30",
  3: "from-chart-3/75 via-chart-3/30",
  4: "from-chart-4/75 via-chart-4/30",
  5: "from-chart-5/75 via-chart-5/30",
};
