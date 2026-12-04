import {
  useCallback,
  useEffect,
  useEffectEvent,
  useReducer,
  useRef,
  useState,
} from "react";
import type {
  DeckCardData,
  DeckEpisode,
  DeckLiveState,
  DeckMediaCardData,
} from "@/shared/ui/Deck.types";
import type { DeckAuxMode } from "@/shared/ui/DeckControls.types";
import {
  MINI_SEEK_EVENT,
  type MiniSeekDetail,
} from "@/shared/ui/miniPlayerSeek";

type PlayerState = {
  /** The card loaded in the player (null until the first Play). */
  liveId: string | null;
  playing: boolean;
  /** Episode shown on each card, by card id. */
  episodeIndex: Record<string, number>;
  /** Seconds listened on each card's current episode. */
  elapsed: Record<string, number>;
  /** An episode started from a feed row (no deck card is live then). */
  external: { episode: DeckEpisode; elapsed: number } | null;
  swappingId?: string;
};

type Action =
  | { type: "play-card"; cardId: string }
  | { type: "start-card"; cardId: string }
  | { type: "toggle" }
  | { type: "play-episode"; episode: DeckEpisode }
  | { type: "swap"; cardId: string }
  | { type: "step"; cardId: string; index: number }
  | { type: "tick"; cards: DeckCardData[] }
  | { type: "seek"; seconds: number }
  | { type: "reset"; state: PlayerState };

const initialState: PlayerState = {
  liveId: null,
  playing: false,
  episodeIndex: {},
  elapsed: {},
  external: null,
};

function reduce(state: PlayerState, action: Action): PlayerState {
  switch (action.type) {
    case "play-card":
      return state.liveId === action.cardId && !state.external
        ? { ...state, playing: !state.playing }
        : { ...state, liveId: action.cardId, external: null, playing: true };
    case "start-card":
      // From the top of the card (its episodes were just replaced).
      return {
        ...state,
        liveId: action.cardId,
        external: null,
        playing: true,
        episodeIndex: { ...state.episodeIndex, [action.cardId]: 0 },
        elapsed: { ...state.elapsed, [action.cardId]: 0 },
      };
    case "toggle":
      return { ...state, playing: !state.playing };
    case "play-episode":
      return {
        ...state,
        liveId: null,
        external: { episode: action.episode, elapsed: 0 },
        playing: true,
      };
    case "swap":
      return { ...state, swappingId: action.cardId };
    case "step":
      return {
        ...state,
        swappingId: undefined,
        episodeIndex: { ...state.episodeIndex, [action.cardId]: action.index },
        elapsed: { ...state.elapsed, [action.cardId]: 0 },
      };
    case "reset":
      return action.state;
    case "seek":
      // Drag to seek on the mini-player: moves what is playing now.
      if (state.external)
        return {
          ...state,
          external: { ...state.external, elapsed: action.seconds },
        };
      return state.liveId
        ? {
            ...state,
            elapsed: { ...state.elapsed, [state.liveId]: action.seconds },
          }
        : state;
    case "tick": {
      if (!state.playing) return state;
      if (state.external) {
        const { episode, elapsed } = state.external;
        return elapsed + 1 >= episode.durationSeconds
          ? { ...state, playing: false }
          : { ...state, external: { episode, elapsed: elapsed + 1 } };
      }
      const card = action.cards.find(
        (item): item is DeckMediaCardData =>
          item.id === state.liveId && item.kind === "media",
      );
      if (!card) return state;
      const index = state.episodeIndex[card.id] ?? 0;
      const elapsed = (state.elapsed[card.id] ?? 0) + 1;
      if (elapsed < card.episodes[index].durationSeconds)
        return { ...state, elapsed: { ...state.elapsed, [card.id]: elapsed } };
      // The episode ended: the next one in this card starts; the last one stops.
      return index < card.episodes.length - 1
        ? {
            ...state,
            episodeIndex: { ...state.episodeIndex, [card.id]: index + 1 },
            elapsed: { ...state.elapsed, [card.id]: 0 },
          }
        : { ...state, playing: false };
    }
  }
}

const startState = ({
  autoplayId,
  resume,
}: {
  autoplayId?: string;
  resume?: { cardId: string; index: number; elapsed: number };
}): PlayerState => ({
  ...initialState,
  ...(resume && {
    episodeIndex: { [resume.cardId]: resume.index },
    elapsed: { [resume.cardId]: resume.elapsed },
  }),
  ...(autoplayId && { liveId: autoplayId, playing: true }),
});

const timeLeft = (seconds: number) =>
  `-${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/**
 * Home playback (hi-fi player logic): Play starts the viewed card and makes it
 * the live card; previous / next move between episodes inside the viewed
 * card; a feed row's Play takes over. Progress is simulated in real time and
 * the episode's audio file plays alongside (it stops when Home unmounts).
 * `autoplayId` starts that card playing on mount (the hand-over from
 * onboarding, where the user already pressed Play: PD-30). `resume` puts a
 * card where the fan stopped it earlier today (the wave resumes during the
 * day, PO 2026-12-03); its Play continues from there.
 */
export function useHomePlayer(
  cards: DeckCardData[],
  shownCard?: DeckCardData,
  autoplayId?: string,
  resume?: { cardId: string; index: number; elapsed: number },
  /** A new value (another preview state) starts the player over. */
  resetKey?: unknown,
) {
  const [state, dispatch] = useReducer(
    reduce,
    { autoplayId, resume },
    startState,
  );
  const [startedFor, setStartedFor] = useState(resetKey);
  if (startedFor !== resetKey) {
    setStartedFor(resetKey);
    dispatch({ type: "reset", state: startState({ autoplayId, resume }) });
  }
  const audioElement = useRef<HTMLAudioElement | null>(null);
  const attachAudio = useCallback((element: HTMLAudioElement | null) => {
    audioElement.current = element;
  }, []);
  const swapTimer = useRef(0);

  const liveCard = cards.find(
    (card): card is DeckMediaCardData =>
      card.kind === "media" && card.id === state.liveId,
  );
  const liveIndex = liveCard ? cards.indexOf(liveCard) : -1;
  const liveEpisode = liveCard
    ? liveCard.episodes[state.episodeIndex[liveCard.id] ?? 0]
    : undefined;
  const nowPlaying = state.external?.episode ?? liveEpisode;
  const elapsed = state.external
    ? state.external.elapsed
    : liveCard
      ? (state.elapsed[liveCard.id] ?? 0)
      : 0;
  const progress = nowPlaying
    ? (elapsed / nowPlaying.durationSeconds) * 100
    : 0;

  const live: DeckLiveState | undefined =
    liveCard && liveEpisode
      ? {
          cardId: liveCard.id,
          progress,
          timeLeft: timeLeft(liveEpisode.durationSeconds - elapsed),
        }
      : undefined;

  const shownIsLive = !!shownCard && shownCard.id === state.liveId;
  const away = state.liveId !== null && !!liveCard && !shownIsLive;
  const aux: DeckAuxMode | undefined = away
    ? "back"
    : !shownCard || shownCard.kind === "system"
      ? undefined
      : shownCard.role === "wave"
        ? "tune"
        : "save";
  const shownEpisodeIndex = shownCard
    ? (state.episodeIndex[shownCard.id] ?? 0)
    : 0;
  const shownEpisodeCount =
    shownCard?.kind === "media" ? shownCard.episodes.length : 0;

  const step = (direction: number) => {
    if (!shownCard || shownCard.kind !== "media") return;
    const index = Math.max(
      0,
      Math.min(shownEpisodeCount - 1, shownEpisodeIndex + direction),
    );
    if (index === shownEpisodeIndex) return;
    const cardId = shownCard.id;
    dispatch({ type: "swap", cardId });
    window.clearTimeout(swapTimer.current);
    swapTimer.current = window.setTimeout(
      () => dispatch({ type: "step", cardId, index }),
      160,
    );
  };

  const isPlayingShown = shownIsLive && !state.external && state.playing;

  // Simulated progress: one second per second while playing.
  useEffect(() => {
    if (!state.playing) return;
    const timer = window.setInterval(
      () => dispatch({ type: "tick", cards }),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [state.playing, cards]);

  // Real audio follows the simulated player.
  const audioSrc = nowPlaying?.audio;
  const audioEpisode = nowPlaying?.id;
  useEffect(() => {
    const audio = audioElement.current;
    if (!audio) return;
    if (!audioSrc) {
      audio.pause();
      return;
    }
    if (audio.dataset.episode !== audioEpisode) {
      audio.dataset.episode = audioEpisode;
      audio.src = audioSrc;
    }
    if (state.playing) audio.play().catch(() => undefined);
    else audio.pause();
  }, [audioSrc, audioEpisode, state.playing]);

  // Drag to seek on the mini-player (miniPlayerSeek.ts): its release moves
  // the position, as useMiniPlayback does on the other screens.
  const onSeek = useEffectEvent((event: Event) => {
    const value = (event as CustomEvent<MiniSeekDetail>).detail?.progress;
    if (typeof value !== "number" || !nowPlaying) return;
    const seconds = Math.min(
      nowPlaying.durationSeconds - 1,
      Math.round((value / 100) * nowPlaying.durationSeconds),
    );
    dispatch({ type: "seek", seconds: Math.max(0, seconds) });
  });
  useEffect(() => {
    const listener = (event: Event) => onSeek(event);
    window.addEventListener(MINI_SEEK_EVENT, listener);
    return () => window.removeEventListener(MINI_SEEK_EVENT, listener);
  }, []);

  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  return {
    attachAudio,
    live,
    liveIndex,
    nowPlaying,
    playing: state.playing,
    progress,
    aux,
    isPlayingShown,
    episodeIndex: state.episodeIndex,
    /** Seconds listened on each card's current episode. */
    elapsed: state.elapsed,
    swappingId: state.swappingId,
    prevDisabled: shownEpisodeIndex === 0,
    nextDisabled: shownEpisodeIndex >= shownEpisodeCount - 1,
    playCard: (cardId: string) => dispatch({ type: "play-card", cardId }),
    startCard: (cardId: string) => dispatch({ type: "start-card", cardId }),
    toggle: () => dispatch({ type: "toggle" }),
    playEpisode: (episode: DeckEpisode) =>
      dispatch({ type: "play-episode", episode }),
    previous: () => step(-1),
    next: () => step(1),
  };
}
