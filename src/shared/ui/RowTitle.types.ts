import type { ReactNode } from "react";

/**
 * Text emphasis level (D5, T-033). `focus` = foreground 100% (the main object
 * of the screen), `content` = content-foreground 88% (titles that are the
 * content itself), `utility` = muted-foreground 72% (navigation and utility
 * rows, dividers).
 */
export type RowTitleTone = "focus" | "content" | "utility";

export type RowTitleProps = {
  children: ReactNode;
  /** Layout (truncate, line clamp, flex). No size, weight or colour: use tone. */
  className?: string;
  as?: "p" | "span" | "div";
  /** Emphasis level. Default `content`. */
  tone?: RowTitleTone;
};
