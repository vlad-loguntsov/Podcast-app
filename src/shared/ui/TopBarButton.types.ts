import type { ComponentProps } from "react";
import type { Button } from "@/components/ui/button";

export type TopBarButtonProps = Omit<
  ComponentProps<typeof Button>,
  "variant" | "size"
> & {
  /**
   * `glass` over imagery (a hero, a video, a tile header), `plain` on a bar
   * or on the page background (D11). Default `plain`.
   */
  variant?: "glass" | "plain";
};
