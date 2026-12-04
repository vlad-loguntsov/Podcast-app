import type { DeckMediaCardData } from "./Deck.types";

export type DeckMediaCardProps = {
  card: DeckMediaCardData;
  /** Episode shown in the footer and lit in the segments. */
  episodeIndex: number;
  /** Set while this card is playing: the episode becomes the title. */
  live?: { progress: number; timeLeft: string };
  /** Fades the text out while the episode changes. */
  swapping?: boolean;
};
