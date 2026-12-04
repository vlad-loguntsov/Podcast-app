// Mocks for the Content flow (T-012), part 2: show, host and news pages.
// Fictional text only. Shared helpers and the team page live in content.ts.

import type { TeamTagData } from "@/shared/ui/TeamTag.types";
import {
  episodeById,
  episodesByShow,
  episodes,
  hostById,
  hosts,
  leagueById,
  newsById,
  news,
  shorts,
  showById,
  shows,
  teamById,
  toTeamTag,
} from "./catalog";
import {
  contentNowPlaying,
  showCadence,
  toContentEpisode,
  toContentShow,
  toShortsShelfItem,
  uniqueHosts,
  type PageStatus,
} from "./content";

type PageVariant = { status: PageStatus; following?: boolean };

const variantOf = <Mocks extends Record<string, PageVariant>>(
  mocks: Mocks,
  name: string,
): PageVariant => mocks[name as keyof Mocks] ?? mocks.default;

// ── Show page (/shows/:id) ──

export const showScreenMocks = {
  // Default follows the catalog.
  default: { status: "ready" },
  "not-following": { status: "ready", following: false },
  following: { status: "ready", following: true },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, PageVariant>;

const showTag = (teamId?: string, leagueId?: string): TeamTagData => {
  const team = teamId ? teamById(teamId) : undefined;
  if (team) return toTeamTag(team);
  const league = leagueById(leagueId ?? "cpl");
  return { name: league?.shortName ?? "League", logo: league?.logo };
};

export function showPage(id: string, variantName: string) {
  const variant = variantOf(showScreenMocks, variantName);
  const show = showById(id) ?? shows[0];
  const found = Boolean(showById(id));
  const showEpisodes = episodesByShow(show.id);
  const hasVideo = showEpisodes.some((episode) => episode.video);
  const base = toContentShow(show, variant.following ?? show.followed);
  return {
    key: `${show.id}:${variantName}`,
    status: found ? variant.status : ("error" as PageStatus),
    errorTitle: found ? "Couldn't load this show" : "Couldn't find this show",
    show: {
      ...base,
      meta: `${base.meta}${hasVideo ? " · audio + video" : ""}`,
      description: `${show.description} ${show.descriptionMore ?? ""}`.trim(),
      tag: showTag(show.teamId, show.leagueId),
      teamId: show.teamId,
      teamName: show.teamId ? teamById(show.teamId)?.shortName : undefined,
    },
    following: base.following,
    shorts: shorts
      .filter(
        (short) => short.source.kind === "show" && short.source.id === show.id,
      )
      .map(toShortsShelfItem),
    hosts: uniqueHosts([show.id]),
    /** Newest first, as published. */
    episodes: showEpisodes.map(toContentEpisode),
    nowPlaying: contentNowPlaying(),
  };
}

// ── Host page (/hosts/:id) — no host follow (PD-26) ──

export const hostScreenMocks = {
  default: { status: "ready" },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, PageVariant>;

export function hostPage(id: string, variantName: string) {
  const variant = variantOf(hostScreenMocks, variantName);
  const host = hostById(id) ?? hosts[0];
  const found = Boolean(hostById(id));
  const hostShows = host.showIds
    .map((showId) => showById(showId))
    .filter((show) => show !== undefined);
  const latest = episodes
    .filter((episode) => host.showIds.includes(episode.showId))
    .slice(0, 6);
  return {
    key: `${host.id}:${variantName}`,
    status: found ? variant.status : ("error" as PageStatus),
    errorTitle: found ? "Couldn't load this host" : "Couldn't find this host",
    host: {
      id: host.id,
      name: host.name,
      role: host.role,
      photo: host.photo,
      initials: host.name
        .split(" ")
        .map((part) => part[0])
        .join(""),
      bio: host.bio,
    },
    shows: hostShows.map((show) => ({
      ...toContentShow(show),
      meta: showCadence(show),
    })),
    episodes: latest.map(toContentEpisode),
    nowPlaying: contentNowPlaying(),
  };
}

// ── News article (/news/:id) ──

export const newsScreenMocks = {
  default: { status: "ready" },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, PageVariant>;

export function newsPage(id: string, variantName: string) {
  const variant = variantOf(newsScreenMocks, variantName);
  const item = newsById(id) ?? news[0];
  const found = Boolean(newsById(id));
  const team = teamById(item.teamId);
  const { body } = item;
  const words = body.join(" ").split(/\s+/u).length;
  return {
    key: `${item.id}:${variantName}`,
    status: found ? variant.status : ("error" as PageStatus),
    errorTitle: found
      ? "Couldn't load this article"
      : "Couldn't find this article",
    article: {
      id: item.id,
      headline: item.headline,
      image: item.image,
      time: item.time,
      readTime: `${Math.max(1, Math.round(words / 200))} min read`,
      body,
      tag: team ? toTeamTag(team) : showTag(undefined, "cpl"),
      teamId: team?.id,
      teamName: team?.shortName,
    },
    related: item.relatedEpisodeIds
      .map((episodeId) => episodeById(episodeId))
      .filter((episode) => episode !== undefined)
      .map(toContentEpisode),
    nowPlaying: contentNowPlaying(),
  };
}
