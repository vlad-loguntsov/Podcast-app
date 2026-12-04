import type { ComponentProps } from "react";
import type { Button } from "@/components/ui/button";

export type SkipButtonProps = Omit<
  ComponentProps<typeof Button>,
  "variant" | "size" | "asChild" | "children"
> & {
  direction: "previous" | "next";
  /** `main` is 52px (deck), `quiet` is 44px and dimmer (player). Default `main`. */
  variant?: "main" | "quiet";
};
