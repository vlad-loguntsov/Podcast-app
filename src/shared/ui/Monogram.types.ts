import type { ReactNode } from "react";

export type MonogramProps = {
  children: ReactNode;
  /** Layout only. No size, weight or colour: it takes the parent's colour. */
  className?: string;
};
