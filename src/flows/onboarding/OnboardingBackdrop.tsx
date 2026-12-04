import { HeroBackground } from "@/shared/ui/HeroBackground";
import { useOnboardingBackdrop } from "./useOnboardingBackdrop";

/**
 * The hero background with its colour tween. A separate component so the
 * per-frame colour updates re-render only the background, not the wizard.
 */
export function OnboardingBackdrop({ tones }: { tones: string[] }) {
  const colors = useOnboardingBackdrop(tones);
  return <HeroBackground colors={colors} />;
}
