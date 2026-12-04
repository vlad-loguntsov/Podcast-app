import type { EntityKind, EntityThumbSize } from "./EntityThumb.types";

// D10 in one place: teams, leagues, hosts, people and cities are round;
// shows and episodes are square with the 7px cover radius (rounded-sm).
// A topic is an icon tile: round inside a pill (up to 28px), a 7px
// square tile in a row, like every icon tile (D14, D22).
export const entityThumbShapeClass: Record<EntityKind, string> = {
  team: "rounded-full",
  league: "rounded-full",
  host: "rounded-full",
  person: "rounded-full",
  city: "rounded-full",
  show: "rounded-sm",
  episode: "rounded-sm",
  topic: "rounded-sm",
};

/** A topic tile is round at pill sizes (up to 28px, inside tags and chips),
 * a 7px square tile from 40px up (rows). */
export const entityTopicShapeClass: Record<EntityThumbSize, string> = {
  tag: "rounded-full",
  chip: "rounded-full",
  xs: "rounded-full",
  sm: "rounded-sm",
  md: "rounded-sm",
  lg: "rounded-sm",
  xl: "rounded-sm",
};

export const entityThumbSizeClass: Record<EntityThumbSize, string> = {
  tag: "size-4",
  chip: "size-[22px]",
  xs: "size-7",
  sm: "size-10 compact:size-7",
  md: "size-12",
  lg: "size-16 compact:size-10",
  xl: "size-20",
};

/** Glyph size inside the fallback, per thumb size. */
export const entityThumbIconClass: Record<EntityThumbSize, string> = {
  tag: "size-2.5",
  chip: "size-3",
  xs: "size-3.5",
  sm: "size-5",
  md: "size-5",
  lg: "size-7",
  xl: "size-8",
};

/** Monograms only fit from 40px up. */
export const entityThumbShowsMonogram: Record<EntityThumbSize, boolean> = {
  tag: false,
  chip: false,
  xs: false,
  sm: true,
  md: true,
  lg: true,
  xl: true,
};
