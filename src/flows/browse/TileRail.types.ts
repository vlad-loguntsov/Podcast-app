import type { Icon } from "@phosphor-icons/react";

export type TileTone = "pink" | "violet" | "blue" | "orange" | "mint";

/** A "Leagues and more" tile: a league, a city or a category. */
export type BrowseTileData = {
  id: string;
  kind: "league" | "city" | "category";
  name: string;
  to: string;
  tone: TileTone;
  /** Live context: Playoffs, Draft week, Offseason. */
  badge?: string;
  image?: string;
  icon?: Icon;
};
