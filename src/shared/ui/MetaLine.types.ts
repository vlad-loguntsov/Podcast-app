import type { ReactNode } from "react";
import type { TeamTagData } from "./TeamTag.types";

export type MetaLineProps = {
  /** Team, league or topic tag at the start. */
  tag?: TeamTagData;
  /** The source: show name, "News", "News · 3 min read", queue context. */
  source: ReactNode;
  /** Time at the right end ("24 min", "2 h ago"). */
  time?: string;
  /** Layout only: margin, justify. */
  className?: string;
};
