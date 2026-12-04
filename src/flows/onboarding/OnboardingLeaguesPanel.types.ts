import type { OnboardingLeague } from "./useOnboardingScreenData";

export type OnboardingLeagueTile = OnboardingLeague & {
  selected: boolean;
  onToggle: (pressed: boolean) => void;
};

export type OnboardingLeaguesPanelProps = {
  /** Slid up over the deck (Leagues step) or away below the screen. */
  open: boolean;
  status: "ready" | "loading" | "error";
  leagues: OnboardingLeagueTile[];
  onRetry: () => void;
};
