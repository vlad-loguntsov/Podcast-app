export type OnboardingTopBarProps = {
  /** The current step, from 1. */
  step: number;
  stepCount: number;
  /** "Step 2 of 5" for screen readers. */
  stepLabel: (step: number, stepCount: number) => string;
  /** Ready step: dots and Skip fade out, only Back stays. */
  hidden: boolean;
  /** From Teams on; until then there is nothing to go back to. */
  canGoBack: boolean;
  onBack: () => void;
  onSkip: () => void;
};
