// Home screen mocks (T-010): the deck, the Today feed, shorts and filter tags
// for each preview state. Built from the shared catalog; fictional data only.

import {
  ArrowsLeftRightIcon,
  ClockCounterClockwiseIcon,
  CompassIcon,
  FirstAidIcon,
  SparkleIcon,
  TrophyIcon,
  WaveformIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import type { DeckCardData, DeckMediaCardData } from "@/shared/ui/Deck.types";
import type { NewsCoverTone } from "@/shared/ui/NewsCover.types";
import {
  episodeById,
  episodesInProgress,
  followedTeams,
  leagues,
  news,
  shorts,
  showById,
  teamById,
  teams,
  toEpisodeRow,
  toNewsItem,
} from "./catalog";
import type { Episode, NewsItem } from "./catalogTypes";
import { demoContent } from "./demoContent";
import type {
  HomeData,
  HomeFeedEntry,
  HomeFilterTag,
  HomeShort,
} from "./homeTypes";
import {
  curatedTodayEpisode,
  currentStreak,
  streakDays,
  streakStates,
} from "./streak";
import {
  curatedWaveSource,
  deckEpisodes,
  toDeckEpisode,
  topicTags,
  waveCover,
  waveEpisodesOf,
  waveSource,
} from "./wave";

export type * from "./homeTypes";

// ── Deck ──

const teamMix = (teamId: string, episodeIds: string[]): DeckMediaCardData => {
  const team = teamById(teamId)!;
  return {
    kind: "media",
    id: team.id,
    role: "mix",
    title: `${team.shortName} mix`,
    cover: team.card ?? team.logo ?? "",
    tags: [
      { kind: "team", label: team.name, logo: team.logo ?? "" },
      ...(team.newCount
        ? [{ kind: "new" as const, label: `${team.newCount} new` }]
        : []),
    ],
    episodes: deckEpisodes(...episodeIds),
  };
};

const league = leagues[0];
const unfinished = episodesInProgress().slice(0, 3);

const continueCard: DeckCardData = {
  kind: "system",
  id: "continue",
  title: "Continue listening",
  subtitle: `${unfinished.length} unfinished episodes`,
  actionLabel: "View all",
  actionIcon: ClockCounterClockwiseIcon,
  to: "/library/continue",
  fan: unfinished.map((episode) => ({
    image: showById(episode.showId)?.cover ?? "",
    progress: episode.progress ?? 0,
  })),
};

const waveCard: DeckMediaCardData = {
  kind: "media",
  id: "wave",
  role: "wave",
  title: waveSource.title,
  cover: waveCover,
  tags: [
    { kind: "topic", label: "Wave", icon: WaveformIcon },
    { kind: "new", label: "4 new" },
  ],
  // The pool with the saved tuning (PO 2026-12-03: tuning is remembered).
  episodes: waveEpisodesOf(waveSource),
};

const leagueMix: DeckMediaCardData = {
  kind: "media",
  id: "league",
  role: "mix",
  title: "League mix",
  cover: league.logo,
  tags: [{ kind: "team", label: league.shortName, logo: league.logo }],
  episodes: deckEpisodes("e03", "e10"),
};

const notFollowed = teams.filter((team) => !team.followed).slice(0, 4);

const findMoreCard: DeckCardData = {
  kind: "system",
  id: "find-more",
  title: "Find more teams",
  subtitle: "Shows you might like",
  actionLabel: "Explore",
  actionIcon: CompassIcon,
  to: "/browse",
  scatter: [
    ...["hawks", "ravens", "bears"].map((id, slot) => ({
      slot,
      logo: teamById(id)?.logo,
      monogram: teamById(id)?.monogram ?? "",
    })),
    { slot: 3, logo: league.logo, monogram: "L" },
    ...notFollowed.map((team, i) => ({ slot: 4 + i, monogram: team.monogram })),
  ],
};

const defaultDeck: DeckCardData[] = [
  continueCard,
  waveCard,
  teamMix("hawks", ["e06", "e05"]),
  teamMix("bears", ["e07", "e08"]),
  teamMix("ravens", ["e04", "e09"]),
  leagueMix,
  findMoreCard,
];

/** Playoff skin (PD-9): the Wave recolours in the Hawks palette. */
const playoffDeck: DeckCardData[] = defaultDeck.map((card) =>
  card.id === "wave"
    ? {
        ...waveCard,
        title: demoContent.playoff.title,
        paletteSource: teamById("hawks")?.card,
        tags: [
          { kind: "topic", label: "Playoffs", icon: TrophyIcon },
          { kind: "new", label: demoContent.playoff.badge },
        ],
      }
    : card,
);

const recommended = (
  showId: string,
  episodeIds: string[],
): DeckMediaCardData => {
  const show = showById(showId)!;
  return {
    kind: "media",
    id: showId,
    role: "mix",
    title: show.title,
    cover: show.cover,
    tags: [{ kind: "topic", label: "Recommended", icon: SparkleIcon }],
    episodes: deckEpisodes(...episodeIds),
  };
};

/** No follows yet (E3-2): curated wave, recommendations, Find more. */
const curatedDeck: DeckCardData[] = [
  {
    ...waveCard,
    title: curatedWaveSource.title,
    tags: [{ kind: "topic", label: "Wave", icon: WaveformIcon }],
    episodes: waveEpisodesOf(curatedWaveSource),
  },
  recommended("league-daily", ["e03", "e10"]),
  recommended("draft-board", ["e11"]),
  recommended("fantasy-huddle", ["e12"]),
  findMoreCard,
];

// ── Feed ──

// Generated covers for news without a photo (T-027): the team colour as a
// chart token (fixed per team, a stable pick for any other team) and the
// glyph of the story's category.
const TEAM_TONES: Record<string, NewsCoverTone> = {
  hawks: 3,
  bears: 4,
  ravens: 2,
  cpl: 5,
};
const toneOf = (teamId: string): NewsCoverTone =>
  TEAM_TONES[teamId] ??
  ((([...teamId].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 5) +
    1) as NewsCoverTone);
const CATEGORY_ICONS: Record<string, Icon> = {
  "Trade rumors": ArrowsLeftRightIcon,
  Injuries: FirstAidIcon,
  "Game recap": TrophyIcon,
};

/** Every news story is a card in the news slider (image or generated cover). */
const newsEntry = (item: NewsItem): HomeFeedEntry => {
  const category = item.tags.find((tag) => tag in CATEGORY_ICONS);
  return {
    kind: "news-card",
    id: item.id,
    group: item.group,
    filters: [item.teamId, ...item.tags],
    news: {
      ...toNewsItem(item),
      cover: {
        tone: toneOf(item.teamId),
        ...(category && { icon: CATEGORY_ICONS[category], category }),
      },
    },
  };
};
const episodeEntry = (episode: Episode): HomeFeedEntry => ({
  kind: "episode",
  id: episode.id,
  group: episode.group,
  filters: [showById(episode.showId)?.teamId ?? league.id, ...episode.tags],
  // Home's rows lead with the show's cover (T-035).
  row: { ...toEpisodeRow(episode), cover: showById(episode.showId)?.cover },
  deck: toDeckEpisode(episode),
});
/**
 * Home's feed (T-027): per group, the news (shown as a slider) and the audio
 * episodes (the list). Video episodes stay in Shorts, shows and the player.
 */
const feedOf = (ids: string[]) =>
  ids.flatMap((id) => {
    if (id.startsWith("n"))
      return [newsEntry(news.find((item) => item.id === id)!)];
    const episode = episodeById(id)!;
    return episode.video ? [] : [episodeEntry(episode)];
  });

const defaultFeed = feedOf([
  ...["n01", "n02", "n09", "n10", "e01", "e02", "e03"],
  ...["n03", "n04", "n05", "n06", "n08", "n11"],
  ...["e06", "e07", "e09", "e14", "e10", "e12"],
]);
const popularFeed = feedOf([
  ...["n01", "n02", "n09", "e03", "e10"],
  ...["n05", "n07", "n06", "n11", "e12", "e17", "e18"],
]);

// ── Shorts and tags ──

const homeShorts: HomeShort[] = shorts.map((short) => ({
  id: short.id,
  label: teamById(short.teamId)?.shortName ?? league.shortName,
  poster: short.poster,
  isNew: short.isNew,
}));

const followedTags: HomeFilterTag[] = followedTeams()
  .slice(0, 2)
  .map((team) => ({ id: team.id, label: team.shortName, logo: team.logo }));

const base: HomeData = {
  status: "ready",
  feedStatus: "ready",
  deck: defaultDeck,
  startIndex: 1,
  feedTitle: "Today",
  tags: [{ id: "all", label: "All" }, ...followedTags, ...topicTags],
  shorts: homeShorts,
  feed: defaultFeed,
  streakDays,
  streak: currentStreak,
  wave: waveSource,
  // The default visit is a fan coming back later the same day (PO 2026-12-03):
  // they stopped the wave in its 3rd episode earlier, so the Wave card opens
  // on "Resume · 3 of 4" and Play reads Resume.
  waveResume: { index: 2, elapsed: 7 * 60 },
};

/** The wave as it is built in the morning: nothing played yet. */
const freshWave: HomeData = { ...base, waveResume: undefined };

/**
 * Home right after onboarding (?intro=1, PD-30): a new user has nothing
 * started, so the deck has no Continue listening card and opens on the Wave.
 */
export const homeIntro: HomeData = {
  ...freshWave,
  deck: defaultDeck.filter((card) => card.id !== continueCard.id),
  startIndex: 0,
};

export const homeMocks = {
  default: base,
  loading: { ...base, status: "loading" },
  error: { ...base, feedStatus: "error" },
  empty: {
    ...freshWave,
    deck: curatedDeck,
    startIndex: 0,
    feedTitle: "Popular in the league",
    tags: [{ id: "all", label: "All" }, ...topicTags],
    feed: popularFeed,
    wave: curatedWaveSource,
    streak: { ...currentStreak, todayEpisode: curatedTodayEpisode },
  },
  playoff: { ...base, deck: playoffDeck },
  // First visit of the day: the wave is new, so the card says Play.
  "wave-fresh": freshWave,
  // Wednesday was missed: the week's rest day kept the streak (PO 2026-12-03).
  "rest-day": { ...base, streak: streakStates["rest-day"] },
} satisfies Record<string, HomeData>;
