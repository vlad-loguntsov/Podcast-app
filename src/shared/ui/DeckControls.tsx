/**
 * @custom Deck player row: Play morphs between a round button and an icon + label pill in a fixed slot (hi-fi Home controls).
 * @approved Vlad Loguntsov 2026-12-03
 */
import {
  ArrowUUpLeftIcon,
  PlusCircleIcon,
  QueueIcon,
  SlidersHorizontalIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { DeckControlsProps } from "./DeckControls.types";
import { PlayButton } from "./PlayButton";
import { SkipButton } from "./SkipButton";

/**
 * Controls under the deck (hi-fi .controls): queue · previous · Play · next ·
 * right slot. Play is filled with the selected card's accent (--deck-accent,
 * set by the screen). On system cards Play widens into a pill with the card's
 * icon and label in the same slot, and queue / previous / next step aside.
 * The right slot is "Back to now playing" (undo arrow), "Tune your wave"
 * (sliders) or "Save to Library" (plus), or hidden. Hidden controls keep
 * their place so nothing jumps.
 */
export function DeckControls({
  variant,
  playing,
  playLabel,
  actionLabel,
  actionIcon,
  prevDisabled,
  nextDisabled,
  aux,
  disabled,
  intro,
  onQueue,
  onPrev,
  onPlay,
  onNext,
  onAux,
}: DeckControlsProps) {
  return (
    <div
      data-variant={variant}
      data-intro={intro}
      className="group/controls flex items-center justify-center gap-5"
    >
      <Button
        variant="subtle"
        size="transport-sm"
        aria-label="Queue"
        disabled={disabled}
        onClick={onQueue}
        className="transition-[opacity,scale] duration-200 group-data-[intro=true]/controls:pointer-events-none group-data-[intro=true]/controls:opacity-0! group-data-[variant=system]/controls:pointer-events-none group-data-[variant=system]/controls:opacity-0!"
      >
        <QueueIcon weight="fill" />
      </Button>
      <SkipButton
        direction="previous"
        disabled={disabled || prevDisabled}
        onClick={onPrev}
        className="transition-[opacity,scale] duration-200 group-data-[intro=true]/controls:pointer-events-none group-data-[intro=true]/controls:opacity-0! group-data-[variant=system]/controls:pointer-events-none group-data-[variant=system]/controls:opacity-0!"
      />
      <div className="relative size-[76px] shrink-0">
        {intro && (
          <span className="absolute inset-0 animate-ping rounded-full bg-(--deck-accent)/40" />
        )}
        <PlayButton
          variant="accent-glow"
          aria-label={playLabel}
          playing={playing}
          expanded={variant === "system"}
          icon={variant === "system" ? actionIcon : undefined}
          disabled={disabled}
          onClick={onPlay}
          className="absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden"
        >
          <span className="max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity] duration-300 group-data-[variant=system]/controls:max-w-[100px] group-data-[variant=system]/controls:opacity-100">
            {actionLabel}
          </span>
        </PlayButton>
      </div>
      <SkipButton
        direction="next"
        disabled={disabled || nextDisabled}
        onClick={onNext}
        className="transition-[opacity,scale] duration-200 group-data-[intro=true]/controls:pointer-events-none group-data-[intro=true]/controls:opacity-0! group-data-[variant=system]/controls:pointer-events-none group-data-[variant=system]/controls:opacity-0!"
      />
      <Button
        variant={aux === "back" ? "plain" : "subtle"}
        size="transport-sm"
        data-gone={!aux}
        aria-label={
          aux === "back"
            ? "Back to now playing"
            : aux === "tune"
              ? "Tune your wave"
              : "Save to Library"
        }
        disabled={disabled}
        onClick={onAux}
        className="transition-[opacity,scale] duration-200 group-data-[intro=true]/controls:pointer-events-none group-data-[intro=true]/controls:opacity-0! data-[gone=true]:pointer-events-none data-[gone=true]:opacity-0"
      >
        {aux === "back" ? (
          <ArrowUUpLeftIcon weight="fill" />
        ) : aux === "tune" ? (
          <SlidersHorizontalIcon weight="fill" />
        ) : (
          <PlusCircleIcon weight="fill" />
        )}
      </Button>
    </div>
  );
}
