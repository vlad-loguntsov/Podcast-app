/**
 * @custom Leagues panel over the deck: with a Drawer, Skip and Continue stop taking taps and Tab can't leave the panel.
 * @approved Vlad Loguntsov 2026-12-04
 */
import { CheckIcon } from "@phosphor-icons/react";
import { Skeleton } from "@/components/ui/skeleton";
import { Toggle } from "@/components/ui/toggle";
import { ErrorState } from "@/shared/ui/ErrorState";
import { Heading, Text } from "@/shared/ui/typography";
import type { OnboardingLeaguesPanelProps } from "./OnboardingLeaguesPanel.types";

/**
 * Leagues step (PD-30): a panel that slides up over the deck and slides away
 * again into Teams. Big tiles, several can be on; a chosen tile lights up in
 * the brand colour with a check. Loading shows tile skeletons, error a Retry.
 */
export function OnboardingLeaguesPanel({
  open,
  status,
  leagues,
  onRetry,
}: OnboardingLeaguesPanelProps) {
  return (
    <section
      aria-hidden={!open}
      inert={!open}
      data-open={open}
      className="absolute inset-x-0 top-14 bottom-0 z-30 translate-y-[105%] rounded-t-xl bg-card px-4 pt-6 shadow-panel transition-transform duration-500 ease-[cubic-bezier(.22,.8,.24,1)] data-[open=true]:translate-y-0"
    >
      <Heading level={2}>Which leagues do you follow?</Heading>
      <Text variant="muted" className="mt-1">
        Pick as many as you like
      </Text>
      {status === "error" ? (
        <ErrorState
          title="Couldn't load leagues"
          description="Check your connection and try again."
          onRetry={onRetry}
        />
      ) : (
        <div
          aria-busy={status === "loading"}
          className="mt-5 grid grid-cols-2 gap-2.5"
        >
          {status === "loading"
            ? leagues.map((league) => (
                <Skeleton key={league.id} className="h-26 rounded-xl" />
              ))
            : leagues.map((league) => (
                <Toggle
                  key={league.id}
                  pressed={league.selected}
                  onPressedChange={league.onToggle}
                  aria-label={league.name}
                  variant="card"
                >
                  <league.icon
                    weight="fill"
                    className="text-muted-foreground transition-colors group-data-[state=on]/toggle:text-primary"
                  />
                  <span className="absolute top-3 right-3 grid size-5 scale-50 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-[opacity,scale] duration-200 group-data-[state=on]/toggle:scale-100 group-data-[state=on]/toggle:opacity-100">
                    <CheckIcon weight="bold" className="size-3" />
                  </span>
                  <div className="flex w-full min-w-0 flex-col">
                    <Heading level={4} as="div">
                      {league.sport}
                    </Heading>
                    <Text
                      as="span"
                      variant="small"
                      className="truncate text-subtle-foreground"
                    >
                      {league.name}
                    </Text>
                  </div>
                </Toggle>
              ))}
        </div>
      )}
    </section>
  );
}
