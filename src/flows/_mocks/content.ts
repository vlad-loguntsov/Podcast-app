// Mocks for the Content flow (T-012): team, show, host and news pages.
// Each page reads the shared catalog through a builder here; the preview
// variant (DevBar "Screen state") only changes status and a few flags.
// Show, host and news builders live in contentPages.ts.

import {
  ArrowsLeftRightIcon,
  FirstAidKitIcon,
  FootballIcon,
  HashIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import type { HostCardData } from "@/shared/ui/HostCard.types";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import type { NewsItemData } from "@/shared/ui/NewsCard.types";
import type { ShortsShelfItem } from "@/shared/ui/ShortsShelf.types";
import {
  categoryById,
  cityById,
  episodesByShow,
  hostsByShow,
  leagueById,
  miniNowPlaying,
  news,
  shorts,
  shows,
  showsByTeam,
  teamById,
  teams,
  toEpisodeRow,
  toHostCard,
  toMiniPlayerEpisode,
  toNewsItem,
} from "./catalog";
import type { Episode, Short, Show } from "./catalogTypes";
import { demoContent } from "./demoContent";
import { teamAbout } from "./teamAbout";

export type PageStatus = "ready" | "loading" | "error";

/** An episode row plus what its Play and ⋯ actions need. */
export type ContentEpisode = {
  row: EpisodeRowData;
  showId: string;
  mini: MiniPlayerEpisode;
};

/** What every content page passes to the simulated player (PD-27). */
export type ContentNowPlaying = {
  id: string;
  episode: MiniPlayerEpisode;
  progress: number;
  playing: boolean;
};

export type ContentShow = {
  id: string;
  title: string;
  cover: string;
  /** "Daily · 3 episodes" */
  meta: string;
  description: string;
  daily: boolean;
  following: boolean;
};

export type FeedTag = { name: string; icon: Icon };

export type TeamFeedItem =
  | {
      kind: "episode";
      id: string;
      tags: string[];
      episode: ContentEpisode;
    }
  | {
      kind: "news-card" | "news-row";
      id: string;
      tags: string[];
      news: NewsItemData;
    };

// ── Shared helpers (also used by contentPages.ts) ──

const FALLBACK_POSTER = demoContent.browse.featured.image;

const tagIcons: Record<string, Icon> = {
  "Trade rumors": ArrowsLeftRightIcon,
  Injuries: FirstAidKitIcon,
  "Game recap": FootballIcon,
};

export const toContentEpisode = (episode: Episode): ContentEpisode => ({
  row: toEpisodeRow(episode),
  showId: episode.showId,
  mini: toMiniPlayerEpisode(episode),
});

export const contentNowPlaying = (): ContentNowPlaying => miniNowPlaying();

export const toShortsShelfItem = (short: Short): ShortsShelfItem => ({
  id: short.id,
  title: short.title,
  poster: short.poster,
  isNew: short.isNew,
});

/** "Daily" for daily shows, otherwise the category name. */
export const showCadence = (show: Show) =>
  show.daily ? "Daily" : (categoryById(show.categoryId)?.name ?? "Show");

const countLabel = (count: number) =>
  count === 1 ? "1 episode" : `${count} episodes`;

export const toContentShow = (
  show: Show,
  following = show.followed,
): ContentShow => ({
  id: show.id,
  title: show.title,
  cover: show.cover,
  meta: `${showCadence(show)} · ${countLabel(episodesByShow(show.id).length)}`,
  description: show.description,
  daily: show.daily,
  following,
});

export const uniqueHosts = (showIds: string[]): HostCardData[] => {
  const seen = new Map<string, HostCardData>();
  for (const showId of showIds)
    for (const host of hostsByShow(showId))
      if (!seen.has(host.id)) seen.set(host.id, toHostCard(host));
  return [...seen.values()];
};

export const toFeedTags = (names: string[]): FeedTag[] =>
  [...new Set(names)].map((name) => ({
    name,
    icon: tagIcons[name] ?? HashIcon,
  }));

// ── Team page (/teams/:id) ──

type TeamVariant = {
  status: PageStatus;
  following?: boolean;
  playoff?: boolean;
  noShorts?: boolean;
};

export const teamScreenMocks = {
  // Default follows the catalog (Hawks, Bears, Ravens are followed).
  default: { status: "ready" },
  "not-following": { status: "ready", following: false },
  following: { status: "ready", following: true },
  playoff: { status: "ready", following: true, playoff: true },
  "no-shorts": { status: "ready", noShorts: true },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, TeamVariant>;

const MIX_MINUTES = 48;

/** Today first, then Earlier; within a group news and episodes alternate. */
const interleave = <Item>(first: Item[], second: Item[]) => {
  const merged: Item[] = [];
  for (let i = 0; i < Math.max(first.length, second.length); i++) {
    if (first[i]) merged.push(first[i]);
    if (second[i]) merged.push(second[i]);
  }
  return merged;
};

export function teamPage(id: string, variantName: string) {
  const variant: TeamVariant =
    teamScreenMocks[variantName as keyof typeof teamScreenMocks] ??
    teamScreenMocks.default;
  const team = teamById(id) ?? teams[0];
  const found = Boolean(teamById(id));
  const league = leagueById(team.leagueId);
  const city = team.cityId ? cityById(team.cityId) : undefined;
  const teamShows = [...showsByTeam(team.id)].sort(
    (first, second) => Number(second.daily) - Number(first.daily),
  );
  const leagueShow = shows.find(
    (show) => show.leagueId === team.leagueId && show.daily,
  );
  const allShows = leagueShow ? [...teamShows, leagueShow] : teamShows;
  const showIds = new Set(teamShows.map((show) => show.id));
  const teamEpisodes = [...showIds].flatMap((showId) => episodesByShow(showId));
  const teamNews = news.filter((item) => item.teamId === team.id);

  const toEpisodeItem = (episode: Episode): TeamFeedItem => ({
    kind: "episode",
    id: episode.id,
    tags: episode.tags,
    episode: toContentEpisode(episode),
  });
  const toNewsFeedItem = (item: (typeof news)[number]): TeamFeedItem => ({
    kind: item.image ? "news-card" : "news-row",
    id: item.id,
    tags: item.tags,
    news: toNewsItem(item),
  });
  const group = (name: "today" | "earlier") =>
    interleave(
      teamNews.filter((item) => item.group === name).map(toNewsFeedItem),
      teamEpisodes
        .filter((episode) => episode.group === name)
        .map(toEpisodeItem),
    );
  const today = group("today");
  const earlier = group("earlier");

  return {
    key: `${team.id}:${variantName}`,
    status: found ? variant.status : ("error" as PageStatus),
    errorTitle: found ? "Couldn't load this team" : "Couldn't find this team",
    team: {
      id: team.id,
      name: team.name,
      shortName: team.shortName,
      meta: [league?.name, city?.name].filter(Boolean).join(" · "),
      about: team.about,
      achievements: team.achievements,
      ...teamAbout(team, teamShows),
      logo: team.logo,
      monogram: team.monogram,
      video: team.backgroundVideo,
      poster: team.backgroundPoster ?? team.background ?? FALLBACK_POSTER,
    },
    following: variant.following ?? team.followed,
    playoff: variant.playoff
      ? {
          badges: [
            `Playoffs · ${demoContent.playoff.badge}`,
            demoContent.playoff.series,
          ],
        }
      : undefined,
    mix: {
      id: `mix-${team.id}`,
      title: `${team.shortName} mix`,
      subtitle: variant.playoff
        ? "Series coverage first"
        : team.newCount
          ? `${team.newCount} new · shows, news, episodes`
          : "Shows, news and episodes",
      artwork: team.card ?? team.logo,
      minutes: MIX_MINUTES,
      mini: {
        title: `${team.shortName} mix`,
        showName: team.name,
        artwork: team.card ?? team.logo ?? FALLBACK_POSTER,
        duration: MIX_MINUTES * 60,
      },
    },
    shorts: variant.noShorts
      ? []
      : shorts
          .filter((short) => short.teamId === team.id)
          .slice(0, 10)
          .map(toShortsShelfItem),
    shows: allShows.map((show) => toContentShow(show)),
    hosts: uniqueHosts([...showIds]).slice(0, 3),
    feedTags: toFeedTags([...today, ...earlier].flatMap((item) => item.tags)),
    feed: { today, earlier },
    nowPlaying: contentNowPlaying(),
  };
}
