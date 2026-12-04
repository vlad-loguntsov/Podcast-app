import type { ReactNode } from "react";
import type { EntityThumbProps } from "./EntityThumb.types";

export type TopBarTitleProps = {
  /** One line, truncated. */
  children: ReactNode;
  /** The object's picture beside the title, always 28px (D10 shape). */
  thumb?: Omit<EntityThumbProps, "size" | "surface" | "className">;
  /** A small line above the title ("Playing from"). */
  label?: string;
  /** `center` for a bar with controls on both sides (the player). */
  align?: "start" | "center";
};
