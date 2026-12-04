import type { TileTone } from "./TileRail.types";

/** Tile colours are the chart tokens (D1); literal classes so Tailwind sees them. */
export const tileToneClass: Record<TileTone, string> = {
  pink: "bg-chart-1",
  violet: "bg-chart-2",
  blue: "bg-chart-3",
  orange: "bg-chart-4",
  mint: "bg-chart-5",
};
