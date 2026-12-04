import type { ReactNode } from "react";

export type RailProps = {
  /** Names the rail for screen readers. */
  label: string;
  /** `CarouselItem variant="rail"`, one per card. */
  children: ReactNode;
  /** Layout only: margin above, and the gap as `[--rail-gap:…]`. */
  className?: string;
};
