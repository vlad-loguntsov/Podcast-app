import { CaretLeftIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TopBarButton } from "@/shared/ui/TopBarButton";
import type { OnboardingTopBarProps } from "./OnboardingTopBar.types";

/**
 * Top of every step: Back on the left (from Teams on), progress dots in the
 * centre (the current step is a wider pill) and Skip on the right. Sits where
 * Home's header will be, above the deck and above the Leagues panel.
 */
export function OnboardingTopBar({
  step,
  stepCount,
  stepLabel,
  hidden,
  canGoBack,
  onBack,
  onSkip,
}: OnboardingTopBarProps) {
  return (
    <div
      data-hidden={hidden}
      className="group/bar pointer-events-none absolute inset-x-4 top-1 z-40 grid h-10 grid-cols-[1fr_auto_1fr] items-center transition-[opacity,visibility] duration-300 group-data-[searching=true]/onb:invisible group-data-[searching=true]/onb:opacity-0"
    >
      <div
        data-shown={canGoBack}
        inert={!canGoBack}
        className="pointer-events-auto -ml-2 justify-self-start transition-opacity duration-300 data-[shown=false]:opacity-0"
      >
        <TopBarButton aria-label="Back" onClick={onBack}>
          <CaretLeftIcon weight="bold" />
        </TopBarButton>
      </div>
      <Progress
        variant="steps"
        size="lg"
        value={step}
        max={stepCount}
        getValueLabel={stepLabel}
        aria-label="Setup"
        className="transition-opacity duration-500 group-data-[hidden=true]/bar:opacity-0"
      />
      <div
        inert={hidden}
        className="pointer-events-auto -mr-2 justify-self-end transition-opacity duration-500 group-data-[hidden=true]/bar:opacity-0"
      >
        <Button
          variant="plain"
          onClick={onSkip}
          className="h-9 px-3.5 text-muted-foreground"
        >
          Skip
        </Button>
      </div>
    </div>
  );
}
