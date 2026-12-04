import type { ReactNode } from "react";
import type { RowTitleTone } from "./RowTitle.types";

export type ListRowProps = {
  /** RowTitle, one line. */
  title: ReactNode;
  /** One meta line under the title at the meta level (D27). */
  meta?: ReactNode;
  /** Leading picture: an EntityThumb, optionally after a rank. */
  media?: ReactNode;
  /** Title emphasis (D25). Default `content`; `utility` for recents. */
  titleTone?: RowTitleTone;
  /**
   * The row's target: a Link or a Button stretched over the row
   * (`className="absolute inset-0"`). It goes first, so a press on it shows
   * the row's highlight and a press on `action` doesn't.
   */
  target?: ReactNode;
  /** Trailing control (Follow, ✕), above the target. */
  action?: ReactNode;
  /** List semantics: `li` inside a `ul`/`ol`. Default `div`. */
  as?: "div" | "li" | "article";
};
