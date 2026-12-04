export type OnboardingAlertRow = {
  id: string;
  label: string;
  description: string;
  on: boolean;
  onToggle: (checked: boolean) => void;
};

export type OnboardingAlertsProps = {
  alerts: OnboardingAlertRow[];
};
