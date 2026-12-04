import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { PlayButtonProps } from "./PlayButton.types";

/**
 * Play in the playback rows (deck, player): one 76px circle (Button size
 * `transport-play`) that shows play, pause or a spinner. Its name follows the
 * state unless `aria-label` says more ("Play Your teams today").
 * `className` may only place it.
 */
export function PlayButton({
  variant = "accent",
  playing = false,
  loading = false,
  expanded = false,
  icon: ActionIcon,
  disabled,
  children,
  ...props
}: PlayButtonProps) {
  return (
    <Button
      data-slot="play-button"
      data-expanded={expanded}
      data-loading={loading}
      variant={variant}
      size="transport-play"
      aria-label={loading ? "Loading" : playing ? "Pause" : "Play"}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Spinner />
      ) : ActionIcon ? (
        <ActionIcon weight="fill" />
      ) : playing ? (
        <PauseIcon weight="fill" />
      ) : (
        <PlayIcon weight="fill" />
      )}
      {children}
    </Button>
  );
}
