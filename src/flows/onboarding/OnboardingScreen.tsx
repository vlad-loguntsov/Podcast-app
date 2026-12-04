import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppScreen } from "@/shared/ui/AppScreen";
import { Deck } from "@/shared/ui/Deck";
import { DeckControls } from "@/shared/ui/DeckControls";
import { Heading, Text } from "@/shared/ui/typography";
import { OnboardingAlerts } from "./OnboardingAlerts";
import { OnboardingBackdrop } from "./OnboardingBackdrop";
import { OnboardingFooter } from "./OnboardingFooter";
import { OnboardingLeaguesPanel } from "./OnboardingLeaguesPanel";
import { OnboardingShowChips } from "./OnboardingShowChips";
import { OnboardingTeamPicker } from "./OnboardingTeamPicker";
import { OnboardingTopBar } from "./OnboardingTopBar";
import { useOnboardingScreen } from "./useOnboardingScreen";
import { useOnboardingScreenData } from "./useOnboardingScreenData";

export default function OnboardingScreen() {
  const data = useOnboardingScreenData();
  const [ui, { root, scroller, deck, flyer }] = useOnboardingScreen(data);
  return (
    <AppScreen chromeHidden>
      <div
        ref={root}
        data-step={ui.step}
        data-leaving={ui.leaving}
        className="group/onb relative"
      >
        {/* As on Home: the hero runs up under the status bar and fades out. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-(--safe-top) h-[calc(var(--hero-h)+var(--safe-top)+180px)] max-h-dvh overflow-clip mask-b-from-[calc(100%-240px)] mask-b-to-100%"
        >
          <OnboardingBackdrop tones={ui.deck.tones} />
        </div>
        <div className="relative h-[calc(100dvh-var(--devbar-height)-var(--safe-top))] overflow-clip">
          <OnboardingTopBar {...ui.topBar} />
          <div
            ref={scroller}
            onScroll={ui.onScroll}
            className="absolute inset-0 overflow-hidden overscroll-contain no-scrollbar group-data-[step=teams]/onb:overflow-y-auto"
          >
            <div className="pointer-events-none sticky top-0 z-10 h-(--stage-h)">
              <div className="pointer-events-auto absolute inset-x-0 top-(--deck-top) origin-top scale-(--deck-s) transition-[top,scale] duration-500 ease-[cubic-bezier(.22,.8,.24,1)] group-data-[tracking=true]/onb:transition-none">
                <Deck
                  cards={ui.deck.cards}
                  slots={ui.deck.slots}
                  episodeIndex={ui.deck.episodeIndex}
                  deckRef={deck}
                  {...ui.deck.handlers}
                />
              </div>
            </div>
            {ui.step === "intro" && (
              <div className="flex animate-in flex-col items-center gap-2 px-8 pt-2 text-center duration-500 fade-in slide-in-from-bottom-3">
                <Heading level={2}>Let's build your wave</Heading>
                <Text variant="muted">
                  Pick your teams. We'll turn them into a daily mix you can play
                  with one tap.
                </Text>
              </div>
            )}
            {ui.step === "teams" && (
              <div className="min-h-[calc(100%-var(--fold-h))] animate-in transition-none duration-500 fade-in">
                <OnboardingTeamPicker {...ui.teams} />
              </div>
            )}
            {ui.step === "shows" && (
              <div className="animate-in duration-500 fade-in slide-in-from-bottom-3">
                <OnboardingShowChips {...ui.shows} />
              </div>
            )}
            {ui.step === "notifications" && (
              <div className="animate-in duration-500 fade-in slide-in-from-bottom-3">
                <OnboardingAlerts {...ui.alerts} />
              </div>
            )}
          </div>
          {ui.step === "ready" && (
            <>
              <div className="absolute inset-x-0 top-(--ctl-top) z-20 animate-in duration-700 fade-in zoom-in-90">
                <DeckControls
                  variant="media"
                  playLabel={ui.ready.playLabel}
                  intro
                  onPlay={ui.ready.onPlay}
                />
              </div>
              <div className="absolute inset-x-0 top-[calc(var(--ctl-top)+100px)] z-20 flex animate-in flex-col items-center gap-1 px-8 text-center transition-opacity duration-300 fade-in slide-in-from-bottom-3 group-data-[leaving=true]/onb:opacity-0">
                <Heading level={2}>{ui.ready.title}</Heading>
                <Text variant="muted">{ui.ready.summary}</Text>
              </div>
            </>
          )}
          <OnboardingLeaguesPanel {...ui.leagues} />
          <OnboardingFooter {...ui.bottom} />
        </div>
        <div
          ref={flyer}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-50 opacity-0"
        >
          <Avatar className="size-14 after:hidden">
            {ui.flyer.logo && <AvatarImage src={ui.flyer.logo} alt="" />}
            <AvatarFallback>{ui.flyer.monogram}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </AppScreen>
  );
}
