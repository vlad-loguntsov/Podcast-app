import type { Icon } from "@phosphor-icons/react";

/**
 * Right slot: back = "Back to now playing" (another card is playing),
 * tune = "Tune your wave", save = "Save to Library". Undefined hides it.
 */
export type DeckAuxMode = "back" | "tune" | "save";

export type DeckControlsProps = {
  /** system = Continue listening / Find more: Play becomes an icon + label pill. */
  variant: "media" | "system";
  playing?: boolean;
  /** Accessible name of Play, e.g. "Play Your teams today" or "Pause". */
  playLabel: string;
  /** System cards: the pill's label and icon ("View all", clock). */
  actionLabel?: string;
  actionIcon?: Icon;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  aux?: DeckAuxMode;
  /** Loading: every control is disabled. */
  disabled?: boolean;
  /** Intro (onboarding's last step): only Play shows, and it pulses. */
  intro?: boolean;
  onQueue?: () => void;
  onPrev?: () => void;
  onPlay?: () => void;
  onNext?: () => void;
  onAux?: () => void;
};
