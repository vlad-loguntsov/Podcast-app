import { SkipBackIcon, SkipForwardIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { SkipButtonProps } from "./SkipButton.types";

/**
 * Previous and next in the playback rows (deck, player). `main` is 52px,
 * `quiet` is 44px and dimmer; both looks are Button variants. Named
 * "Previous" or "Next" unless `aria-label` says more.
 * `className` may only place or hide it.
 */
export function SkipButton({
  direction,
  variant = "main",
  ...props
}: SkipButtonProps) {
  return (
    <Button
      data-slot="skip-button"
      variant={variant === "quiet" ? "transport-quiet" : "transport"}
      size={variant === "quiet" ? "transport-sm" : "transport"}
      aria-label={direction === "previous" ? "Previous" : "Next"}
      {...props}
    >
      {direction === "previous" ? (
        <SkipBackIcon weight="fill" />
      ) : (
        <SkipForwardIcon weight="fill" />
      )}
    </Button>
  );
}
