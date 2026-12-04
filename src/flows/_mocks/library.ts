// Screen mocks for the Library flow (T-015): /library, /library/continue and
// /library/history. Fictional data only. Teams, shows and episodes come from
// the shared catalog by id; the data hooks map them to view models.

import {
  episodeById,
  episodes,
  episodesInProgress,
  leagueById,
  miniNowPlaying,
  showById,
  showsByTeam,
  streakDays,
  teamById,
  toEpisodeRow,
  toMiniPlayerEpisode,
} from "./catalog";
import type { Show, Team } from "./catalogTypes";
import { queueMocks } from "./player";

export type LibraryStatus = "ready" | "loading" | "error";

export type LibraryFollowKind = "team" | "show";

export type LibraryFollowMock = {
  kind: LibraryFollowKind;
  id: string;
  /** Context badge instead of a "N new" count, e.g. "Playoffs". */
  context?: string;
};

/**
 * Follows, most recently followed first (the "Recent" sort). A–Z sorts by
 * name in the UI hook.
 */
const follows: LibraryFollowMock[] = [
  { kind: "team", id: "hawks", context: "Playoffs" },
  { kind: "show", id: "hawks-daily" },
  { kind: "team", id: "bears" },
  { kind: "show", id: "ravens-weekly" },
  { kind: "show", id: "bears-today" },
  { kind: "team", id: "ravens" },
  { kind: "show", id: "hawks-film-room" },
];

/** "N new" per show (episodes since the fan last opened it). Teams use the catalog newCount. */
const showNewCounts: Record<string, number> = {
  "hawks-daily": 3,
  "bears-today": 1,
};

// ── View models (the UI hooks read these shapes through the data hooks) ──

export type LibraryFollow = {
  id: string;
  kind: LibraryFollowKind;
  name: string;
  /** "Team · Coastal Pro League", "Show · Hawks". */
  meta: string;
  image?: string;
  /** Monogram when a team has no crest. */
  monogram: string;
  /** "3 new" or a context like "Playoffs"; shown right after the name. */
  badge?: { label: string; tone: "new" | "context" };
  /** /teams/:id or /shows/:id. */
  to: string;
};

const teamFollow = (team: Team, context?: string): LibraryFollow => ({
  id: team.id,
  kind: "team",
  name: team.name,
  meta: `Team · ${leagueById(team.leagueId)?.name ?? "League"}`,
  image: team.logo,
  monogram: team.monogram,
  badge: context
    ? { label: context, tone: "context" }
    : team.newCount
      ? { label: `${team.newCount} new`, tone: "new" }
      : undefined,
  to: `/teams/${team.id}`,
});

const showFollow = (show: Show): LibraryFollow => {
  const team = show.teamId ? teamById(show.teamId) : undefined;
  const count = showNewCounts[show.id];
  return {
    id: show.id,
    kind: "show",
    name: show.title,
    meta: `Show · ${team?.shortName ?? "League"}`,
    image: show.cover,
    monogram: show.title.charAt(0),
    badge: count ? { label: `${count} new`, tone: "new" } : undefined,
    to: `/shows/${show.id}`,
  };
};

const toFollow = (mock: LibraryFollowMock): LibraryFollow[] => {
  if (mock.kind === "team") {
    const team = teamById(mock.id);
    return team ? [teamFollow(team, mock.context)] : [];
  }
  const show = showById(mock.id);
  return show ? [showFollow(show)] : [];
};

const followItems = follows.flatMap(toFollow);

/** A follow's newest episode, what "Play latest" plays (PO 2026-12-03). */
export type LibraryLatestEpisode = {
  id: string;
  title: string;
  mini: ReturnType<typeof toMiniPlayerEpisode>;
};

/**
 * Newest episode per follow id: for a show its newest episode, for a team
 * the newest across all its shows (the catalog lists episodes newest first).
 */
export const libraryLatest: Record<string, LibraryLatestEpisode> =
  Object.fromEntries(
    follows.flatMap((follow) => {
      const showIds =
        follow.kind === "team"
          ? showsByTeam(follow.id).map((show) => show.id)
          : [follow.id];
      const episode = episodes.find((item) => showIds.includes(item.showId));
      return episode
        ? [
            [
              follow.id,
              {
                id: episode.id,
                title: episode.title,
                mini: toMiniPlayerEpisode(episode),
              },
            ],
          ]
        : [];
    }),
  );

/** Started episodes, most recently played first. */
const continueIds = ["e01", "e07", "e05", "e14"];

const inProgressCount = episodesInProgress().length;

const queueMock = queueMocks.default;
const upNextCount = queueMock.queueIds.length - queueMock.currentIndex - 1;

export const libraryNowPlaying = miniNowPlaying();

// ── /library ──

const pinned = {
  continueSummary: `${inProgressCount} episodes in progress`,
  queueSummary: `${queueMock.mixName} · ${upNextCount} episodes`,
  historySummary: "Played recently",
};

export type LibraryMock = {
  status: LibraryStatus;
  streakDays: number;
  pinned: typeof pinned;
  follows: LibraryFollow[];
};

export const libraryMocks: Record<
  "default" | "no-follows" | "loading" | "error",
  LibraryMock
> = {
  default: { status: "ready", streakDays, pinned, follows: followItems },
  "no-follows": { status: "ready", streakDays, pinned, follows: [] },
  loading: { status: "loading", streakDays, pinned, follows: [] },
  error: { status: "error", streakDays, pinned, follows: [] },
};

// ── /library/continue ──

const toEntry = (id: string, time?: string) => {
  const episode = episodeById(id)!;
  const row = toEpisodeRow(episode);
  return {
    row: time ? { ...row, time, progress: undefined } : row,
    showId: episode.showId,
    mini: toMiniPlayerEpisode(episode),
  };
};

type EpisodeEntry = ReturnType<typeof toEntry>;

export const continueMocks: Record<
  "default" | "empty",
  { episodes: EpisodeEntry[] }
> = {
  default: { episodes: continueIds.map((id) => toEntry(id)) },
  empty: { episodes: [] },
};

// ── /library/history ──

/** Played episodes; `time` is when it was played, shown at the right end of the meta line. */
const historyGroups = [
  {
    title: "Today",
    items: [
      { id: "e02", time: "7:40 AM" },
      { id: "e03", time: "7:12 AM" },
    ],
  },
  {
    title: "This week",
    items: [
      { id: "e06", time: "Tue" },
      { id: "e10", time: "Mon" },
      { id: "e09", time: "Mon" },
    ],
  },
  {
    title: "Earlier",
    items: [
      { id: "e13", time: "Nov 27" },
      { id: "e11", time: "Nov 26" },
      { id: "e16", time: "Nov 24" },
    ],
  },
];

export const historyMocks: Record<
  "default" | "empty",
  { groups: { title: string; episodes: EpisodeEntry[] }[] }
> = {
  default: {
    groups: historyGroups.map((group) => ({
      title: group.title,
      episodes: group.items.map((item) => toEntry(item.id, item.time)),
    })),
  },
  empty: { groups: [] },
};
