import type { Icon } from "@phosphor-icons/react";
import type { ComponentProps } from "react";
import type { Button } from "@/components/ui/button";

export type PlayButtonProps = Omit<
  ComponentProps<typeof Button>,
  "variant" | "size" | "asChild"
> & {
  /**
   * `accent` takes the cover's --play-accent (player), `accent-glow` the
   * card's --deck-accent with a glow (deck). Default `accent`.
   */
  variant?: "accent" | "accent-glow";
  playing?: boolean;
  /** A spinner in place of the icon; the button can't be pressed. */
  loading?: boolean;
  /** Widens the circle into a pill for an icon and a label (the children). */
  expanded?: boolean;
  /** Replaces the play / pause icon. */
  icon?: Icon;
};
