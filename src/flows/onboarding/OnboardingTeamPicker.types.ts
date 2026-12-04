import type { ChangeEventHandler, MouseEventHandler } from "react";

export type OnboardingCrest = {
  id: string;
  shortName: string;
  logo?: string;
  monogram: string;
  picked: boolean;
  /** Picks (the crest flies into the deck) or removes the team. */
  onPick: MouseEventHandler<HTMLButtonElement>;
};

export type OnboardingCrestGroup = {
  id: string;
  /** League name; shown when more than one league is listed. */
  label?: string;
  crests: OnboardingCrest[];
};

export type OnboardingTeamPickerProps = {
  query: string;
  onQueryChange: ChangeEventHandler<HTMLInputElement>;
  /** The search got focus: it needs the screen. */
  onSearchFocus: () => void;
  onSearchBlur: () => void;
  /** A press on a crest must not close the keyboard: the list would move
   *  from under the finger, and the fan may want to pick more. */
  onCrestPress: MouseEventHandler<HTMLButtonElement>;
  groups: OnboardingCrestGroup[];
  /** "No teams match “Zephyrs”", when the search finds nothing. */
  emptyLabel?: string;
};
