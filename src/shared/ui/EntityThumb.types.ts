import type { Icon } from "@phosphor-icons/react";

/** What the picture shows. The kind decides the shape (D10). */
export type EntityKind =
  | "team"
  | "league"
  | "host"
  | "person"
  | "city"
  | "show"
  | "episode"
  | "topic";

/**
 * tag 16 · chip 22 · xs 28 · sm 40 · md 48 · lg 64 · xl 80 (px). `tag` and
 * `chip` sit inside a pill (TeamTag, Toggle chip).
 */
export type EntityThumbSize = "tag" | "chip" | "xs" | "sm" | "md" | "lg" | "xl";

export type EntityThumbProps = {
  kind: EntityKind;
  /** Logo, cover or photo. Without it the fallback shows. */
  src?: string;
  /** Initials shown without a picture (sizes sm and up). */
  monogram?: string;
  /** Glyph shown without a picture: a topic's icon, a crest placeholder. */
  icon?: Icon;
  size?: EntityThumbSize;
  /**
   * `page` (default): soft fill on the page, a card or a sheet. `imagery`:
   * dark glass with a hairline, for a crest over a cover or a photo.
   */
  surface?: "page" | "imagery";
  /** Layout only (position, margin, transitions of opacity in a picker). */
  className?: string;
};
