import { useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { neutralPalette } from "@/shared/ui/coverPalette";
import { useCoverPalettes } from "@/shared/hooks/useCoverPalettes";
import { useHomeDeck } from "./useHomeDeck";
import { useHomeFeed } from "./useHomeFeed";
import { useHomePlayer } from "./useHomePlayer";
import { useHomeScroll } from "./useHomeScroll";
import type { DeckEpisode } from "@/shared/ui/Deck.types";
import type { HomeData } from "./useHomeScreenData";
import { useTuneWave } from "@/shared/hooks/useTuneWave";
import { withWaveResume } from "./waveResume";

/** How long Home shows only the deck after the onboarding hand-over. */
const INTRO_HOLD_MS = 450;

/**
 * Home's UI behaviour (hi-fi v15): the deck and its player, the colour of the
 * selected cover, the first-screen layout and magnetic scroll, the feed, the
 * sheets, and the onboarding hand-over (?intro=1, PD-30: the Wave starts
 * playing at once and the chrome slides in around the deck; &start=<card id>
 * picks the card, T-027).
 */
export function useHomeScreen(data: HomeData) {
  useDarkFirst();
  const navigate = useNavigate();
  const searchText = useLocation({
    select: (location) => location.searchStr,
  });
  const [introDone, setIntroDone] = useState(false);
  const fromOnboarding = /[?&]intro=1(&|$)/.test(String(searchText));
  const intro = !introDone && fromOnboarding;
  const [streakOpen, setStreakOpen] = useState(false);
  const [neutral] = useState(neutralPalette);
  /** The wave's episodes after Tune your wave (for this deck only). */
  const [tunedWave, setTunedWave] = useState<{
    deck: HomeData["deck"];
    episodes: DeckEpisode[];
  } | null>(null);

  const cards = useMemo(
    () =>
      tunedWave?.deck === data.deck
        ? data.deck.map((card) =>
            card.kind === "media" && card.role === "wave"
              ? { ...card, episodes: tunedWave.episodes }
              : card,
          )
        : data.deck,
    [data.deck, tunedWave],
  );
  // ?intro=1&start=<card id> (onboarding hand-over, T-027): the deck opens on
  // that card and plays it. No start, or an id with no card here (a club
  // only onboarding knows), falls back to the deck's own start (the Wave).
  const startId = fromOnboarding
    ? new URLSearchParams(String(searchText)).get("start")
    : null;
  const startAt = cards.findIndex((card) => card.id === startId);
  const startIndex = startAt >= 0 ? startAt : data.startIndex;
  const [shownIndex, setShownIndex] = useState(startIndex);
  const shownCard = cards[Math.min(shownIndex, cards.length - 1)];

  const sources = cards.map((card) =>
    card.kind === "media" ? (card.paletteSource ?? card.cover) : "",
  );
  const loaded = useCoverPalettes(sources);
  const palettes = useMemo(
    () =>
      cards.map((card) =>
        card.kind === "media"
          ? (loaded[card.paletteSource ?? card.cover] ?? neutral)
          : neutral,
      ),
    [cards, loaded, neutral],
  );
  const shownPalette = palettes[Math.min(shownIndex, cards.length - 1)];

  // From onboarding (?intro=1) the Wave is already playing: the user pressed
  // Play on the last step, a second tap would be a dead step (PD-30).
  // Earlier today's stop point puts the wave back where the fan left it.
  const waveId = cards.find(
    (card) => card.kind === "media" && card.role === "wave",
  )?.id;
  const player = useHomePlayer(
    cards,
    shownCard,
    intro && cards[startIndex]?.kind === "media"
      ? cards[startIndex].id
      : undefined,
    waveId && data.waveResume
      ? { cardId: waveId, ...data.waveResume }
      : undefined,
    data,
  );
  // A wave started today and not playing says "Resume · 3 of 4" (PO 2026-12-03).
  const deckCards = withWaveResume(cards, player);
  const shownDeckCard = deckCards[Math.min(shownIndex, cards.length - 1)];
  const shownResumes =
    shownDeckCard?.kind === "media" && Boolean(shownDeckCard.resume);

  // ...and the chrome (header, Shorts, Today, tab bar) slides in right after.
  useEffect(() => {
    if (!intro) return;
    const timer = window.setTimeout(() => setIntroDone(true), INTRO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [intro]);
  const scroll = useHomeScroll(`${data.status}-${data.feed.length}-${intro}`);

  const deck = useHomeDeck({
    count: cards.length,
    startIndex,
    barrier: data.startIndex,
    resetKey: data,
    palettes,
    onIndexChange: setShownIndex,
    // A system card's tap runs its Play-slot action (View all, Explore),
    // from the centre or the side (T-035); a media card opens the player.
    actsOnTap: (index) => cards[index]?.kind === "system",
    onOpen: (index) => {
      const card = cards[index];
      if (card?.kind === "system") navigate({ to: card.to });
      else navigate({ to: "/player" });
    },
  });

  const feed = useHomeFeed(data, player, scroll.scrollToFeed);
  const { attachDeck, flipTo, ...deckHandlers } = deck;

  // Play's colour follows the selected cover (--deck-accent on the root).
  const root = scroll.root;
  useEffect(() => {
    root?.style.setProperty("--deck-accent", shownPalette.accent);
  }, [root, shownPalette.accent]);

  const handlePlay = () => {
    if (!shownCard) return;
    if (shownCard.kind === "system") {
      navigate({ to: shownCard.to });
      return;
    }
    player.playCard(shownCard.id);
    setIntroDone(true);
  };

  const handleAux = () => {
    if (player.aux === "back") flipTo(player.liveIndex);
    else if (player.aux === "tune") tune.openSheet();
    else if (player.aux === "save") toast("Saved to Library");
  };

  const tune = useTuneWave(data.wave, {
    action: "play",
    onSaved: (episodes) => {
      setTunedWave({ deck: data.deck, episodes });
      if (waveId) player.startCard(waveId);
    },
    onAllPreferences: () => navigate({ to: "/settings/preferences" }),
  });

  // Streak sheet: "Play today's episode" plays it here, like a feed row.
  const todayEpisode = data.wave.pool.find(
    (episode) => episode.title === data.streak.todayEpisode?.title,
  );
  const playToday = () => {
    if (todayEpisode) {
      player.playEpisode(todayEpisode);
      toast(`Playing ${todayEpisode.title}`);
    }
    setStreakOpen(false);
  };

  const { attachAudio, ...playerState } = player;

  /** Element refs (callback refs), apart from the render values. */
  const refs = {
    root: scroll.attachRoot,
    hero: scroll.attachHero,
    header: scroll.attachHeader,
    controls: scroll.attachControls,
    today: scroll.attachToday,
    stick: scroll.attachStick,
    tagBar: scroll.attachTagBar,
    shorts: scroll.attachShorts,
    deck: attachDeck,
    audio: attachAudio,
  };

  const ui = {
    intro,
    cards: deckCards,
    scroll: {
      shortsOpen: scroll.shortsOpen,
      stuck: scroll.stuck,
      scrolled: scroll.scrolled,
    },
    deck: deckHandlers,
    player: playerState,
    feed,
    tones: shownPalette.tones,
    showDeckSkeleton: data.status === "loading",
    controls: {
      variant: shownCard?.kind === "system" ? "system" : "media",
      playLabel:
        shownCard?.kind === "system"
          ? shownCard.title
          : player.isPlayingShown
            ? "Pause"
            : `${shownResumes ? "Resume" : "Play"} ${shownCard?.title ?? ""}`,
      actionLabel:
        shownCard?.kind === "system" ? shownCard.actionLabel : undefined,
      actionIcon:
        shownCard?.kind === "system" ? shownCard.actionIcon : undefined,
    } as const,
    miniPlayer:
      !scroll.deckInView && player.nowPlaying
        ? {
            episode: {
              title: player.nowPlaying.title,
              showName: player.nowPlaying.showName,
              artwork: player.nowPlaying.artwork,
              duration: player.nowPlaying.durationSeconds,
            },
            playing: player.playing,
            progress: player.progress,
          }
        : null,
    streak: {
      open: streakOpen,
      onOpenChange: setStreakOpen,
      openSheet: () => setStreakOpen(true),
      playToday,
    },
    tune: tune.sheet,
    handlePlay,
    handleAux,
    openQueue: () => navigate({ to: "/player/queue" }),
  };

  return [ui, refs] as const;
}
