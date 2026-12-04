import { HeroBackground } from "@/shared/ui/HeroBackground";
import { useHomeBackdrop } from "./useHomeBackdrop";

/**
 * The hero background with its colour tween. A separate component so the
 * per-frame colour updates re-render only the background, not the screen.
 */
export function HomeBackdrop({ tones }: { tones: string[] }) {
  const colors = useHomeBackdrop(tones);
  return <HeroBackground colors={colors} />;
}
