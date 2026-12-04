import { useNavigate } from "@tanstack/react-router";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { DeckMediaCardData } from "@/shared/ui/Deck.types";
import { neutralPalette } from "@/shared/ui/coverPalette";
import { useOnboardingDeck } from "./useOnboardingDeck";
import { useOnboardingFlight } from "./useOnboardingFlight";
import { useOnboardingLayout } from "./useOnboardingLayout";
import { useCoverPalettes } from "@/shared/hooks/useCoverPalettes";
import { useOnboardingPicks } from "./useOnboardingPicks";
import {
  STEPS,
  bottomAction,
  canGoBack,
  deckSlots,
  plural,
  previousStep,
  restingIndex,
  setupCard,
} from "./onboardingSteps";
import type { OnboardingData, OnboardingStep } from "./useOnboardingScreenData";

const stepLabel = (step: number, stepCount: number) =>
  `Step ${step} of ${stepCount}`;

/** Every card shows its first episode during onboarding. */
const NO_EPISODE_INDEX: Record<string, number> = {};

/**
 * Onboarding's UI behaviour (PD-29, PD-30): one route, six steps around one
 * deck that never leaves the screen. Owns the step, the picks (through
 * useOnboardingPicks), the deck's cards and slots, the colour of the centred
 * card, the crest flight and the hand-over to Home
 * (`/home?intro=1&start=<centred card id>`).
 */
export function useOnboardingScreen(data: OnboardingData) {
  useDarkFirst();
  const navigate = useNavigate();
  const [step, setStep] = useState(data.start.step);
  const layout = useOnboardingLayout(step);
  const [shownIndex, setShownIndex] = useState(0);
  const [retried, setRetried] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [seen, setSeen] = useState(data);
  const picks = useOnboardingPicks(data);
  /** Set when a pick lands: flip to the newest card once it is in. */
  const pendingFlip = useRef(false);
  /** Set when a step opens: where the deck should rest for it. */
  const stepFlip = useRef<number | null>(null);
  /** Set on Ready: where the centred card sits once the Wave is in front. */
  const waveEntering = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  const [neutral] = useState(neutralPalette);

  // A new preview state starts the wizard over at that state's step.
  if (seen !== data) {
    setSeen(data);
    setStep(data.start.step);
    setRetried(false);
    setLeaving(false);
    setGeneration((value) => value + 1);
    picks.reset(data);
  }

  const stepIndex = STEPS.indexOf(step);
  const status = retried ? "ready" : data.status;

  // ── The deck: one card per picked team in pick order, then slots. The
  // Wave joins only on Ready, in front (PO: the deck holds only the
  // user's picks until the end) ──
  const ready = step === "ready";
  const cards = useMemo<DeckMediaCardData[]>(() => {
    const teamCards = picks.teamIds.flatMap(
      (id) => data.teams.find((team) => team.id === id)?.card ?? [],
    );
    return ready ? [data.waveCard, ...teamCards] : teamCards.map(setupCard);
  }, [picks.teamIds, data, ready]);
  const slots = deckSlots(step, cards.length);

  const loaded = useCoverPalettes([
    data.waveCard.cover,
    ...cards.map((card) => card.cover),
  ]);
  const palettes = useMemo(
    () => cards.map((card) => loaded[card.cover] ?? neutral),
    [cards, loaded, neutral],
  );
  const centred = shownIndex < cards.length ? cards[shownIndex] : undefined;
  const palette = palettes[shownIndex] ?? neutral;

  const deck = useOnboardingDeck({
    count: cards.length + slots.length,
    startIndex: restingIndex(data.start.step, data.start.teamIds.length),
    palettes,
    onIndexChange: setShownIndex,
  });
  const flight = useOnboardingFlight(deck.deckElement);
  const { jumpTo, flipTo, popIn } = deck;

  // Cards or slots changed: re-pose in place. A new pick grows into the
  // slot the deck is centred on; on Ready the Wave grows in at the front
  // and the deck spins back to it.
  const itemsKey = `${cards.map((card) => card.id).join(",")}|${slots.length}`;
  useLayoutEffect(() => {
    const flip = pendingFlip.current;
    const wave = waveEntering.current;
    pendingFlip.current = false;
    waveEntering.current = null;
    if (wave !== null) {
      jumpTo(wave);
      flipTo(0);
      popIn(0);
      return;
    }
    jumpTo();
    if (!flip || !cards.length) return;
    const target = cards.length - 1;
    flipTo(target);
    popIn(target);
  }, [itemsKey, cards.length, jumpTo, flipTo, popIn]);

  // A new step: after the re-pose above, spin to where that step rests.
  useLayoutEffect(() => {
    if (stepFlip.current === null) return;
    flipTo(stepFlip.current);
    stepFlip.current = null;
  }, [step, flipTo]);

  // A preview state switch puts the deck where that step rests.
  useLayoutEffect(() => {
    if (!generation) return;
    jumpTo(restingIndex(data.start.step, data.start.teamIds.length));
  }, [generation, data.start, jumpTo]);

  // Play's colour follows the centred card, as on Home.
  useEffect(() => {
    layout.root?.style.setProperty("--deck-accent", palette.accent);
  }, [layout.root, palette.accent]);

  useEffect(
    () => () => {
      for (const timer of timers.current) window.clearTimeout(timer);
    },
    [],
  );

  // ── Steps ──
  const goTo = (next: OnboardingStep) => {
    setStep(next);
    if (next === "shows") picks.preselectDailyShows();
    if (next === "ready") waveEntering.current = shownIndex + 1;
    else stepFlip.current = restingIndex(next, picks.teamIds.length);
  };

  const goBack = () => {
    const previous = previousStep(step, picks.teamIds.length);
    setStep(previous);
    stepFlip.current = restingIndex(previous, picks.teamIds.length);
  };

  const pickTeam = (teamId: string, e: MouseEvent<HTMLButtonElement>) => {
    if (picks.teamIds.includes(teamId)) {
      picks.toggleTeam(teamId);
      return;
    }
    const team = data.teams.find((item) => item.id === teamId);
    if (!team) return;
    // The deck spins to the next free slot while the crest flies into it.
    deck.flipTo(picks.teamIds.length);
    flight.launch(
      e.currentTarget,
      { logo: team.logo, monogram: team.monogram },
      () => {
        pendingFlip.current = true;
        picks.toggleTeam(teamId);
      },
    );
  };

  const leagueCount = picks.leagueIds.length;
  const teamCount = picks.teamIds.length;
  const showCount = picks.showIds.length;

  const primary = bottomAction(step, {
    leagues: leagueCount,
    teams: teamCount,
  });

  // Home starts on the card the user centred (the Wave unless they swiped).
  const startId = centred?.id ?? data.waveCard.id;
  const handlePlay = () => {
    setLeaving(true);
    timers.current.push(
      window.setTimeout(
        () =>
          navigate({
            href: `/home?intro=1&start=${encodeURIComponent(startId)}`,
          }),
        320,
      ),
    );
  };

  // Shows: each card is set up on its own, so a button leads to the next one.
  const nextCard = step === "shows" ? cards[shownIndex + 1] : undefined;
  const nextTeam = data.teams.find((team) => team.id === nextCard?.id);

  // ── Teams step: chosen leagues' crests, filtered by the search ──
  const visibleLeagues = data.leagues.filter(
    (league) => !leagueCount || picks.leagueIds.includes(league.id),
  );
  const needle = picks.query.trim().toLowerCase();
  const groups = visibleLeagues
    .map((league) => ({
      id: league.id,
      label: visibleLeagues.length > 1 ? league.name : undefined,
      crests: data.teams
        .filter(
          (team) =>
            team.leagueId === league.id &&
            (!needle ||
              team.name.toLowerCase().includes(needle) ||
              league.name.toLowerCase().includes(needle)),
        )
        .map((team) => ({
          id: team.id,
          shortName: team.shortName,
          logo: team.logo,
          monogram: team.monogram,
          picked: picks.teamIds.includes(team.id),
          onPick: (e: MouseEvent<HTMLButtonElement>) => pickTeam(team.id, e),
        })),
    }))
    .filter((group) => group.crests.length);

  // ── Shows step: shows of the centred card ──
  const centredTeam = data.teams.find((team) => team.id === centred?.id);
  // A team's own shows, then its league's show (the Wave is not in the
  // deck on this step, so league shows ride along with each team).
  const chipShows = centredTeam
    ? [
        ...data.shows.filter((show) => show.teamId === centredTeam.id),
        ...data.shows.filter(
          (show) => !show.teamId && show.leagueId === centredTeam.leagueId,
        ),
      ]
    : data.shows.filter(
        (show) =>
          !show.teamId &&
          show.leagueId &&
          (!leagueCount || picks.leagueIds.includes(show.leagueId)),
      );

  const ui = {
    step,
    leaving,
    topBar: {
      step: Math.min(stepIndex + 1, STEPS.length - 1),
      stepCount: STEPS.length - 1,
      stepLabel,
      hidden: step === "ready",
      canGoBack: canGoBack(step) && !leaving,
      onBack: goBack,
      onSkip: () => navigate({ to: "/home" }),
    },
    deck: {
      cards,
      slots,
      episodeIndex: NO_EPISODE_INDEX,
      tones: palette.tones,
      handlers: {
        onPointerDown: deck.handlePointerDown,
        onPointerMove: deck.handlePointerMove,
        onPointerUp: deck.handleRelease,
        onPointerCancel: deck.handleRelease,
        onWheel: deck.handleWheel,
        onClick: deck.handleClick,
        onKeyDown: deck.handleKeyDown,
      },
    },
    leagues: {
      open: step === "leagues",
      status,
      leagues: data.leagues.map((league) => ({
        ...league,
        selected: picks.leagueIds.includes(league.id),
        onToggle: () => picks.toggleLeague(league.id),
      })),
      onRetry: () => setRetried(true),
    },
    teams: {
      query: picks.query,
      onQueryChange: (e: ChangeEvent<HTMLInputElement>) =>
        picks.setQuery(e.target.value),
      onSearchFocus: layout.handleSearchFocus,
      onSearchBlur: layout.handleSearchBlur,
      onCrestPress: (e: MouseEvent) => e.preventDefault(),
      groups,
      emptyLabel:
        needle && !groups.length
          ? `No teams match “${picks.query.trim()}”`
          : undefined,
    },
    shows: {
      title: centredTeam ? `${centredTeam.shortName} shows` : "League shows",
      hint:
        teamCount > 1
          ? `Team ${shownIndex + 1} of ${teamCount}`
          : "Pick as many as you like",
      chips: chipShows.map((show) => ({
        id: show.id,
        title: show.title,
        selected: picks.showIds.includes(show.id),
        onToggle: () => picks.toggleShow(show.id),
      })),
    },
    alerts: {
      alerts: data.alerts.map((alert) => ({
        ...alert,
        on: picks.alerts[alert.id] ?? alert.on,
        onToggle: (checked: boolean) => picks.setAlert(alert.id, checked),
      })),
    },
    ready: {
      title: "Your wave is ready",
      summary: teamCount
        ? `${plural(teamCount, "team")} · ${plural(showCount, "show")} · ${data.newEpisodes} new episodes`
        : "A starter mix of popular shows",
      playLabel: `Play ${centred?.title ?? data.waveCard.title}`,
      onPlay: handlePlay,
    },
    bottom: {
      hidden: step === "ready",
      label: primary.label,
      variant:
        primary.chosen && !nextTeam
          ? ("default" as const)
          : ("secondary" as const),
      disabled: step === "leagues" && status === "loading",
      onClick: () => goTo(primary.next),
      next: nextTeam
        ? {
            label: `Next: ${nextTeam.shortName}`,
            onClick: () => flipTo(shownIndex + 1),
          }
        : null,
    },
    onScroll: layout.handleScroll,
    flyer: flight.flyer,
  };

  const refs = {
    root: layout.attachRoot,
    scroller: layout.attachScroller,
    deck: deck.attachDeck,
    flyer: flight.attachFlyer,
  };

  return [ui, refs] as const;
}
