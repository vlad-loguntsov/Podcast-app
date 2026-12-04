import type { LongPressHandlers } from "./longPress";
import type { NewsCoverData } from "./NewsCover.types";
import type { TeamTagData } from "./TeamTag.types";

/** One news item, shown as a 16:9 card (with image) or a headline row (text only). */
export type NewsItemData = {
  id: string;
  headline: string;
  tag: TeamTagData;
  /** Right end of the meta line, e.g. "1h ago" or "Yesterday". */
  time: string;
  image?: string;
  /**
   * The generated cover a card shows when there is no image (team colour,
   * crest, category glyph). Without it an image-less card uses tone 1 and
   * the news glyph.
   */
  cover?: Omit<NewsCoverData, "tag">;
};

/** A news card or row with its actions (PO 2026-12-03: news has ⋯ too). */
export type NewsItemProps = NewsItemData & {
  /**
   * Long press handlers (`longPressHandlers(onMore)` from longPress.ts): a
   * long press opens the news actions sheet, the same as ⋯.
   */
  longPress?: LongPressHandlers;
  /** Opens the news actions sheet; the parent owns it. Without it, no ⋯. */
  onMore?: () => void;
};
