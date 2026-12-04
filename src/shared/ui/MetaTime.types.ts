import type { ReactNode } from "react";

export type MetaTimeProps = {
  children: ReactNode;
  /** Layout only (margin, shrink, truncate). No size, weight or colour. */
  className?: string;
  as?: "p" | "span" | "div";
};
