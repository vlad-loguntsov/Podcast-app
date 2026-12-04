// The fan's wave (PD-7): the episodes it picks from, the teams and topics it
// can be tuned by, and the tuning saved from the last visit. Home (deck card,
// Tune sheet) and Settings → Preferences → Your wave read the same data
// (PO 2026-12-03). Fictional data only.

import {
  ArrowsLeftRightIcon,
  FirstAidIcon,
  TrophyIcon,
} from "@phosphor-icons/react";
import type { DeckEpisode } from "@/shared/ui/Deck.types";
import {
  pickWave,
  type WaveChip,
  type WaveEpisode,
  type WaveSource,
  type WaveTuning,
} from "@/shared/ui/waveTuning";
import { episodeById, followedTeams, showById } from "./catalog";
import type { Episode } from "./catalogTypes";

export const toDeckEpisode = (episode: Episode): DeckEpisode => {
  const show = showById(episode.showId);
  return {
    id: episode.id,
    title: episode.title,
    showId: episode.showId,
    showName: show?.title ?? "",
    duration: episode.duration,
    durationSeconds: episode.durationSeconds,
    audio: episode.audio,
    artwork: show?.cover ?? "",
  };
};
export const deckEpisodes = (...ids: string[]) =>
  ids.map((id) => toDeckEpisode(episodeById(id)!));

// The wave is a listening stream: episodes with a video stay in the feed, on
// show pages and in the player, never in a wave list.

/** Deep dives; everything else in the pool counts as news (the mix control). */
const analysisIds = new Set(["e03", "e09", "e12", "e14", "e18"]);

const waveEpisodes = (...ids: string[]): WaveEpisode[] =>
  ids
    .map((id) => episodeById(id)!)
    .filter((episode) => !episode.video)
    .map((episode) => ({
      ...toDeckEpisode(episode),
      teamId: showById(episode.showId)?.teamId,
      topics: episode.tags,
      kind: analysisIds.has(episode.id) ? "analysis" : "news",
    }));

/** Your wave, in play order: the card shows the first four. */
export const wavePool = waveEpisodes(
  ...["e01", "e02", "e09", "e03", "e06", "e07", "e10", "e14", "e12"],
);
/** No follows yet: the curated wave. */
export const popularPool = waveEpisodes("e03", "e10", "e17", "e12", "e18");

/** Topics in the Today tag bar and the Tune sheet. */
export const topicTags: WaveChip[] = [
  { id: "Trade rumors", label: "Trade rumors", icon: ArrowsLeftRightIcon },
  { id: "Injuries", label: "Injuries", icon: FirstAidIcon },
];

const tuneTopics: WaveChip[] = [
  ...topicTags,
  { id: "Game recap", label: "Game recap", icon: TrophyIcon },
];

/**
 * Saved last time (PO 2026-12-03: tuning is remembered): the fan turned
 * Game recap off. Home's wave card, the Tune sheet and Settings →
 * Preferences → Your wave all start from this.
 */
export const savedTuning: WaveTuning = {
  off: ["Game recap"],
  mix: "balanced",
  length: "any",
};
/** No follows yet: nothing tuned. */
const curatedTuning: WaveTuning = { off: [], mix: "balanced", length: "any" };

export const waveCover = "/brand/wave-card.webp";

export const waveSource: WaveSource = {
  cover: waveCover,
  title: "Your teams today",
  pool: wavePool,
  teams: followedTeams().map((team) => ({
    id: team.id,
    label: team.name,
    logo: team.logo,
  })),
  topics: tuneTopics,
  saved: savedTuning,
};

export const curatedWaveSource: WaveSource = {
  cover: waveCover,
  title: "Popular today",
  pool: popularPool,
  teams: [],
  topics: tuneTopics,
  saved: curatedTuning,
};

/** What the wave card holds today: the pool, tuned. */
export const waveEpisodesOf = (source: WaveSource) =>
  pickWave(source.pool, source.saved);
