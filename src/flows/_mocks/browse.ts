// Mocks for the Browse tab (T-014): /browse blocks in the PD-24 order.
// Search lives in browseSearch.ts, tile pages in browseTiles.ts, shared
// pieces in browseShared.ts. Fictional teams, shows and hosts only.

import {
  cities,
  episodes,
  hosts,
  showById,
  shorts,
  streakDays,
  teamById,
  teams,
  toHostCard,
} from "./catalog";
import { demoContent } from "./demoContent";
import { currentStreak } from "./streak";
import {
  browseNowPlaying,
  browseTiles,
  latestOfShow,
  showMeta,
  type BrowsePlayable,
  type BrowseStatus,
} from "./browseShared";

type BrowseVariant = { status: BrowseStatus; follows: boolean };

export const browseMocks = {
  default: { status: "ready", follows: true },
  "no-follows": { status: "ready", follows: false },
  loading: { status: "loading", follows: true },
  error: { status: "error", follows: true },
} satisfies Record<string, BrowseVariant>;

export type BrowseFeatured = {
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  to: string;
  play?: BrowsePlayable;
};

export type BrowseTopShow = {
  id: string;
  rank: number;
  title: string;
  cover: string;
  meta: string;
  movement: "up" | "down" | "same";
};

/** A large "Because you follow" / "Start with a team" card (E3-14). */
export type BrowseReasonCard = {
  id: string;
  kind: "show" | "team";
  title: string;
  image?: string;
  /** Team crest (teams only): the Unfollow sheet shows it, round (D10). */
  logo?: string;
  monogram: string;
  reason: string;
  to: string;
  following: boolean;
};

export type BrowseVideo = {
  id: string;
  title: string;
  showName: string;
  poster: string;
  duration: string;
};

const featured = (): BrowseFeatured => ({
  ...demoContent.browse.featured,
  to: "/browse/leagues/cpl",
  play: latestOfShow("league-daily"),
});

const ranking: [string, BrowseTopShow["movement"]][] = [
  ["league-daily", "up"],
  ["hawks-daily", "down"],
  ["draft-board", "up"],
  ["bears-today", "same"],
  ["fantasy-huddle", "up"],
];

const topShows = (): BrowseTopShow[] =>
  ranking.flatMap(([id, movement], index) => {
    const show = showById(id);
    return show
      ? [
          {
            id,
            rank: index + 1,
            title: show.title,
            cover: show.cover,
            meta: showMeta(show),
            movement,
          },
        ]
      : [];
  });

const showCards = (): BrowseReasonCard[] =>
  demoContent.browse.showReasons.flatMap(({ id, reason }) => {
    const show = showById(id);
    return show
      ? [
          {
            id,
            kind: "show" as const,
            title: show.title,
            image: show.cover,
            monogram: show.title.charAt(0),
            reason,
            to: `/shows/${id}`,
            following: show.followed,
          },
        ]
      : [];
  });

const teamCards = (): BrowseReasonCard[] =>
  demoContent.browse.teamReasons.flatMap(({ id, reason }) => {
    const team = teamById(id);
    return team
      ? [
          {
            id,
            kind: "team" as const,
            title: team.name,
            image: team.card ?? team.background,
            logo: team.logo,
            monogram: team.monogram,
            reason,
            to: `/teams/${id}`,
            following: false,
          },
        ]
      : [];
  });

const videos = (): BrowseVideo[] =>
  episodes
    .filter((episode) => episode.video && episode.poster)
    .slice(0, 6)
    .map((episode) => ({
      id: episode.id,
      title: episode.title,
      showName: showById(episode.showId)?.title ?? "",
      poster: episode.poster ?? "",
      duration: episode.duration,
    }));

export function browsePage(variantName: string) {
  const variant: BrowseVariant =
    browseMocks[variantName as keyof typeof browseMocks] ?? browseMocks.default;
  const anchorTeam = teams.find((team) => team.followed);
  return {
    key: variantName,
    status: variant.status,
    streakDays,
    streak: currentStreak,
    featured: featured(),
    tiles: browseTiles(variant.follows),
    topShows: topShows(),
    reasons: variant.follows
      ? {
          title: `Because you follow ${anchorTeam?.name ?? "your teams"}`,
          cards: showCards(),
        }
      : { title: "Start with a team", cards: teamCards() },
    videos: videos(),
    shorts: shorts.slice(0, 8).map((short) => ({
      id: short.id,
      title: short.title,
      poster: short.poster,
      isNew: short.isNew,
    })),
    hosts: hosts.map(toHostCard),
    cities: cities.map((city) => ({
      id: city.id,
      name: city.name,
      to: `/browse/cities/${city.id}`,
    })),
    nowPlaying: browseNowPlaying(),
  };
}
