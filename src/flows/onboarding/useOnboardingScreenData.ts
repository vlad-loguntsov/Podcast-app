import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { onboardingMocks } from "@/flows/_mocks/onboarding";
import type { OnboardingData } from "@/flows/_mocks/onboardingTypes";

// The screen's data types, for its parts (only this hook may import mocks).
export type {
  OnboardingAlert,
  OnboardingData,
  OnboardingLeague,
  OnboardingShow,
  OnboardingStep,
  OnboardingTeam,
} from "@/flows/_mocks/onboardingTypes";

/**
 * Onboarding data: leagues, teams, shows and alerts to pick from, the Wave
 * card, and where the wizard opens. During design it picks the DevBar
 * preview state; a developer replaces the lookup with the real catalog and
 * saves the picks, keeping this return shape.
 */
export function useOnboardingScreenData(): OnboardingData {
  const variant = usePreviewVariant();
  return (
    onboardingMocks[variant as keyof typeof onboardingMocks] ??
    onboardingMocks.default
  );
}
