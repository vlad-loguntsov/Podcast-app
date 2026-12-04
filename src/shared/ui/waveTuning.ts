// "Tune your wave" (PD-7): the tuning a fan keeps for their wave, and how it
// picks the wave's episodes. One setting for Home's Tune sheet and Settings →
// Preferences → Your wave (PO 2026-12-03): both read and write the same one.
import type { Icon } from "@phosphor-icons/react";
import type { DeckEpisode } from "./Deck.types";

/**
 * An audio episode the wave can play (the wave is audio only: video episodes
 * stay in the feed, shows and the player).
 */
export type WaveEpisode = DeckEpisode & {
  /** Followed team the episode is about; none = league-wide. */
  teamId?: string;
  /** Topic tags, matched against the topic chips. */
  topics: string[];
  /** news = quick updates; analysis = deep dives (the mix control). */
  kind: "news" | "analysis";
};

/** A team or topic the fan can turn on or off for the wave. */
export type WaveChip = {
  id: string;
  label: string;
  logo?: string;
  icon?: Icon;
};

export type WaveMix = "news" | "balanced" | "analysis";
export type WaveLength = "any" | "short" | "long";

/** The remembered tuning: what is off, the mix and the length. */
export type WaveTuning = {
  /** Team and topic ids turned off. */
  off: string[];
  mix: WaveMix;
  length: WaveLength;
};

/** Everything the Tune sheet needs about the fan's wave. */
export type WaveSource = {
  /** The wave card's art and title, for the sheet header. */
  cover: string;
  title: string;
  /** Episodes the wave picks from, in its own order. */
  pool: WaveEpisode[];
  teams: WaveChip[];
  topics: WaveChip[];
  /** The tuning saved from the last visit. */
  saved: WaveTuning;
};

export const defaultTuning: WaveTuning = {
  off: [],
  mix: "balanced",
  length: "any",
};

/** Episodes the wave card holds. */
export const WAVE_SIZE = 4;
/** "Under 25 min" / "25 min+" split. */
const SHORT_SECONDS = 25 * 60;

export const MIX_OPTIONS: { value: WaveMix; label: string }[] = [
  { value: "news", label: "More news" },
  { value: "balanced", label: "Balanced" },
  { value: "analysis", label: "Deep dives" },
];
export const LENGTH_OPTIONS: { value: WaveLength; label: string }[] = [
  { value: "any", label: "Any length" },
  { value: "short", label: "Under 25 min" },
  { value: "long", label: "25 min+" },
];

/** The wave's episodes for a tuning: filtered, ordered by the mix, first four. */
export function pickWave(pool: WaveEpisode[], tuning: WaveTuning) {
  const off = new Set(tuning.off);
  const fits = (episode: WaveEpisode) =>
    !(episode.teamId && off.has(episode.teamId)) &&
    !episode.topics.some((topic) => off.has(topic)) &&
    (tuning.length === "any" ||
      (tuning.length === "short"
        ? episode.durationSeconds < SHORT_SECONDS
        : episode.durationSeconds >= SHORT_SECONDS));
  const rank = (episode: WaveEpisode) =>
    tuning.mix === "balanced" || episode.kind === tuning.mix ? 0 : 1;
  return pool
    .filter(fits)
    .map((episode, order) => ({ episode, order }))
    .sort(
      (left, right) =>
        rank(left.episode) - rank(right.episode) || left.order - right.order,
    )
    .slice(0, WAVE_SIZE)
    .map(({ episode }) => episode);
}

export const isDefaultTuning = (tuning: WaveTuning) =>
  tuning.off.length === 0 &&
  tuning.mix === defaultTuning.mix &&
  tuning.length === defaultTuning.length;

/** "All on", "Injuries off", "2 off" (Preferences → Your wave). */
export function offSummary(tuning: WaveTuning, chips: WaveChip[]) {
  const off = chips.filter((chip) => tuning.off.includes(chip.id));
  if (off.length === 0) return "All on";
  return off.length === 1 ? `${off[0].label} off` : `${off.length} off`;
}

export const mixLabel = (mix: WaveMix) =>
  MIX_OPTIONS.find((option) => option.value === mix)?.label ?? "";
export const lengthLabel = (length: WaveLength) =>
  LENGTH_OPTIONS.find((option) => option.value === length)?.label ?? "";
