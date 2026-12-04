// Types of the Home mocks (home.ts). Fictional data only.

import type { Icon } from "@phosphor-icons/react";
import type { DeckCardData, DeckEpisode } from "@/shared/ui/Deck.types";
import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import type { NewsItemData } from "@/shared/ui/NewsCard.types";
import type { StreakSheetData } from "@/shared/ui/StreakSheet.types";
import type { WaveChip, WaveEpisode, WaveSource } from "@/shared/ui/waveTuning";

type FeedBase = {
  id: string;
  group: "today" | "earlier";
  /** Team id and content tags this item matches in the tag bar. */
  filters: string[];
};

/**
 * A feed entry. Home shows every news story as a card in the group's news
 * slider (no photo = generated cover, T-027) and the audio episodes as rows
 * with Play below it. "news-row" stays for other lists.
 */
export type HomeFeedEntry =
  | (FeedBase & { kind: "news-card" | "news-row"; news: NewsItemData })
  | (FeedBase & { kind: "episode"; row: EpisodeRowData; deck: DeckEpisode });

/** A tag in the sticky tag bar: All, a team (logo) or a topic (icon). */
export type HomeFilterTag = {
  id: string;
  label: string;
  logo?: string;
  icon?: Icon;
};

/** A Shorts circle: one per source, white ring = new (PD-19). */
export type HomeShort = {
  id: string;
  label: string;
  poster: string;
  isNew: boolean;
};

/** A chip in "Tune your wave" (shared with Settings → Preferences). */
export type HomeTuneItem = WaveChip;

/** An audio episode the wave can play (waveTuning.ts). */
export type HomeWaveEpisode = WaveEpisode;

export type HomeData = {
  /** loading = skeleton deck and rows. */
  status: "ready" | "loading";
  /** error = the feed shows text + Retry; the deck stays. */
  feedStatus: "ready" | "error";
  deck: DeckCardData[];
  /** The card the deck opens on (Your wave). */
  startIndex: number;
  /** "Today", or "Popular in the league" without follows. */
  feedTitle: string;
  tags: HomeFilterTag[];
  shorts: HomeShort[];
  feed: HomeFeedEntry[];
  streakDays: number;
  /** The streak sheet: this week, the next milestone, today's episode. */
  streak: StreakSheetData;
  /**
   * The fan's wave: its pool, the teams and topics it can be tuned by and
   * the tuning saved last time (PO 2026-12-03: tuning is remembered).
   */
  wave: WaveSource;
  /**
   * Where the fan stopped the wave earlier today (episode index, seconds
   * in): it resumes there. A new day builds the wave fresh (PO 2026-12-03).
   */
  waveResume?: { index: number; elapsed: number };
};
