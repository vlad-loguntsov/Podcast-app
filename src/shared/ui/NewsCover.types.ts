import type { Icon } from "@phosphor-icons/react";
import type { TeamTagData } from "./TeamTag.types";

/** Chart token (chart-1 … chart-5) that stands in for the team colour. */
export type NewsCoverTone = 1 | 2 | 3 | 4 | 5;

/**
 * A generated news cover: what a news system shows when a story has no
 * photo. Built only from data every story has (team, category).
 */
export type NewsCoverData = {
  /** The team (or league) the story is about: crest and name. */
  tag: TeamTagData;
  /** Team colour as a chart token; the same team always gets the same tone. */
  tone?: NewsCoverTone;
  /** Category glyph (trade, injury, game recap…); defaults to news. */
  icon?: Icon;
  /**
   * "card" (default): the full cover. "thumb": a small 16:9 picture for a
   * sheet header (48px high): wash, line pattern and the crest only.
   */
  size?: "card" | "thumb";
};
