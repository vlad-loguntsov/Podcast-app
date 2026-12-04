import {
  ArrowClockwiseIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Caption } from "@/shared/ui/Caption";
import { PlayButton } from "@/shared/ui/PlayButton";
import { SkipButton } from "@/shared/ui/SkipButton";

/**
 * Transport row (PD-17): previous · −15 · Play · +30 · next, the same order
 * as the Home deck controls. Play is primary (accent from the cover, 76px),
 * −15/+30 secondary (52px), previous/next tertiary (44px, no outline).
 * Loading shows a spinner inside Play.
 */
export function PlayerControls({
  playing,
  loading,
  accentClassName,
  hasPrevious,
  hasNext,
  onPrevious,
  onSkipBack,
  onToggle,
  onSkipForward,
  onNext,
}: {
  playing: boolean;
  loading: boolean;
  /** Sets --play-accent, Play's fill (from the cover). */
  accentClassName: string;
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onSkipBack: () => void;
  onToggle: () => void;
  onSkipForward: () => void;
  onNext: () => void;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${accentClassName}`}
    >
      <SkipButton
        direction="previous"
        variant="quiet"
        aria-label="Previous episode"
        disabled={!hasPrevious}
        onClick={onPrevious}
      />
      <Button
        variant="transport"
        size="transport"
        aria-label="Back 15 seconds"
        onClick={onSkipBack}
        className="relative"
      >
        <ArrowCounterClockwiseIcon weight="bold" />
        <Caption className="absolute inset-0 grid place-items-center pt-0.5">
          15
        </Caption>
      </Button>
      <PlayButton playing={playing} loading={loading} onClick={onToggle} />
      <Button
        variant="transport"
        size="transport"
        aria-label="Forward 30 seconds"
        onClick={onSkipForward}
        className="relative"
      >
        <ArrowClockwiseIcon weight="bold" />
        <Caption className="absolute inset-0 grid place-items-center pt-0.5">
          30
        </Caption>
      </Button>
      <SkipButton
        direction="next"
        variant="quiet"
        aria-label="Next episode"
        disabled={!hasNext}
        onClick={onNext}
      />
    </div>
  );
}
