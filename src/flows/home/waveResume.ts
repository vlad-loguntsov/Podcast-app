import type { DeckCardData, DeckLiveState } from "@/shared/ui/Deck.types";

type PlayerPosition = {
  live?: DeckLiveState;
  episodeIndex: Record<string, number>;
  elapsed: Record<string, number>;
};

/**
 * Wave position (PO 2026-12-03): during the day the wave resumes where the
 * fan stopped. Once it has been started and is not the live card, the wave
 * card's footer says where it will go on ("Resume · 3 of 4", "31 min left").
 * Stepping with previous / next starts an episode from 0, so it clears this.
 */
export function withWaveResume(
  cards: DeckCardData[],
  player: PlayerPosition,
): DeckCardData[] {
  return cards.map((card) => {
    if (card.kind !== "media" || card.role !== "wave") return card;
    const elapsed = player.elapsed[card.id] ?? 0;
    if (elapsed <= 0 || player.live?.cardId === card.id) return card;
    const index = player.episodeIndex[card.id] ?? 0;
    const episode = card.episodes[index];
    if (!episode) return card;
    const minutesLeft = Math.max(
      1,
      Math.ceil((episode.durationSeconds - elapsed) / 60),
    );
    return {
      ...card,
      resume: {
        label: `Resume · ${index + 1} of ${card.episodes.length}`,
        time: `${minutesLeft} min left`,
      },
    };
  });
}
