import type { ReactNode } from "react";

export type CaptionProps = {
  children: ReactNode;
  /** Layout only (position, wrapping). No size, weight or colour: set the colour on the parent. */
  className?: string;
  as?: "p" | "span" | "div";
};
