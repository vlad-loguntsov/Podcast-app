import { CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { Toggle } from "@/components/ui/toggle";
import { Heading, Text } from "@/shared/ui/typography";
import type { OnboardingShowChipsProps } from "./OnboardingShowChips.types";

/**
 * Shows step, under the deck (PD-30): the shows of the centred card as chips.
 * A chosen chip is filled and shows a check, the others a plus. Swiping the
 * deck swaps the chips for the next team's shows.
 */
export function OnboardingShowChips({
  title,
  hint,
  chips,
}: OnboardingShowChipsProps) {
  return (
    <div className="px-4">
      <Heading level={3} as="h2" className="text-content-foreground">
        {title}
      </Heading>
      <Text variant="small" className="mt-0.5">
        {hint}
      </Text>
      <div
        key={title}
        className="mt-4 flex animate-in flex-wrap gap-2 duration-300 fade-in slide-in-from-bottom-2"
      >
        {chips.map((chip) => (
          <Toggle
            key={chip.id}
            pressed={chip.selected}
            onPressedChange={chip.onToggle}
            variant="chip"
          >
            {chip.selected ? (
              <CheckIcon weight="bold" data-icon="inline-start" />
            ) : (
              <PlusIcon weight="bold" data-icon="inline-start" />
            )}
            {chip.title}
          </Toggle>
        ))}
      </div>
    </div>
  );
}
