import type { Icon } from "@phosphor-icons/react";
import type {
  KeyboardEventHandler,
  MouseEventHandler,
  PointerEventHandler,
  Ref,
  WheelEventHandler,
} from "react";

/** A tag above the card title: a topic (icon), a team (logo) or "N new". */
export type DeckTag =
  | { kind: "topic"; label: string; icon: Icon }
  | { kind: "team"; label: string; logo: string }
  | { kind: "new"; label: string };

/** One episode inside a card; previous and next move between these. */
export type DeckEpisode = {
  id: string;
  title: string;
  showId: string;
  showName: string;
  /** "24 min" */
  duration: string;
  durationSeconds: number;
  audio: string;
  artwork: string;
};

export type DeckMediaCardData = {
  kind: "media";
  id: string;
  /** wave = Your wave (Tune slot), mix = a team/topic mix (Save slot). */
  role: "wave" | "mix";
  title: string;
  cover: string;
  /** Image the colours are taken from, when not the cover (playoff skin). */
  paletteSource?: string;
  tags: DeckTag[];
  episodes: DeckEpisode[];
  /**
   * Started earlier and not playing now (the wave resumes during the day):
   * the footer shows where it goes on instead of the episode and its length.
   */
  resume?: {
    /** "Resume · 3 of 4" */
    label: string;
    /** "31 min left" */
    time: string;
  };
};

export type DeckFanItem = { image: string; progress: number };
export type DeckScatterItem = {
  /** 0–7: fixed spot in the scatter (deckArt.ts). */
  slot: number;
  logo?: string;
  monogram: string;
};

export type DeckSystemCardData = {
  kind: "system";
  id: string;
  title: string;
  subtitle: string;
  /** Label of the Play pill, e.g. "View all". */
  actionLabel: string;
  actionIcon: Icon;
  /** Where the Play pill goes. */
  to: string;
  fan?: DeckFanItem[];
  scatter?: DeckScatterItem[];
};

export type DeckCardData = DeckMediaCardData | DeckSystemCardData;

/** What the media card shows while it is the live (playing) card. */
export type DeckLiveState = {
  cardId: string;
  /** 0–100 */
  progress: number;
  /** "-12:40" */
  timeLeft: string;
};

export type DeckProps = {
  cards: DeckCardData[];
  /**
   * Keys of empty dashed slots drawn after the cards (onboarding: places still
   * to fill). They pose like cards and take the next indexes.
   */
  slots?: string[];
  /** Episode shown on each media card, by card id (default 0). */
  episodeIndex: Record<string, number>;
  live?: DeckLiveState;
  /** Card whose text is fading out while the episode changes. */
  swappingId?: string;
  /** The gesture hook reads the cards from this element and poses them. */
  deckRef?: Ref<HTMLDivElement>;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
  onPointerMove?: PointerEventHandler<HTMLDivElement>;
  onPointerUp?: PointerEventHandler<HTMLDivElement>;
  onPointerCancel?: PointerEventHandler<HTMLDivElement>;
  onWheel?: WheelEventHandler<HTMLDivElement>;
  /** Taps: the card element carries data-index. */
  onClick?: MouseEventHandler<HTMLDivElement>;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
};
