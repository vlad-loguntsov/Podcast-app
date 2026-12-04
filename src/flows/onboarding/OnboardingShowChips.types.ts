export type OnboardingShowChip = {
  id: string;
  title: string;
  selected: boolean;
  onToggle: (pressed: boolean) => void;
};

export type OnboardingShowChipsProps = {
  /** "Hawks shows", or "League shows" while the Wave is centred. */
  title: string;
  hint: string;
  chips: OnboardingShowChip[];
};
