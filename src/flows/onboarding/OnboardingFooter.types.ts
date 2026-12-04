export type OnboardingFooterProps = {
  hidden: boolean;
  label: string;
  variant: "default" | "secondary";
  disabled: boolean;
  onClick: () => void;
  /** Shows step: moves to the next team's card. Null on the last card. */
  next: { label: string; onClick: () => void } | null;
};
