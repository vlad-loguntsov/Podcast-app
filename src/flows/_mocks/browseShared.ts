// Shared pieces of the Browse flow mocks (T-014): tile colours, live badges,
// category icons, simulated playback and follow lookups. Fictional data only.

import {
  CalendarDotsIcon,
  ChartLineUpIcon,
  FilmSlateIcon,
  ListNumbersIcon,
  MicrophoneIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import {
  categories,
  categoryById,
  cities,
  episodeById,
  episodesByShow,
  leagueById,
  leagues,
  miniNowPlaying,
  shows,
  teamById,
  teams,
  toMiniPlayerEpisode,
} from "./catalog";
import type { Show } from "./catalogTypes";

export type BrowseStatus = "ready" | "loading" | "error";

/** Tile colours map to the chart tokens (D1): pink, violet, blue, orange, mint. */
export type TileTone = "pink" | "violet" | "blue" | "orange" | "mint";
export type TileKind = "league" | "city" | "category";

export type BrowseTile = {
  id: string;
  kind: TileKind;
  name: string;
  to: string;
  tone: TileTone;
  /** Live context badge (PD-23 extras): Playoffs, Draft week, Offseason. */
  badge?: string;
  image?: string;
  icon?: Icon;
};

/** One playable thing: the episode id and what the mini-player shows. */
export type BrowsePlayable = { id: string; mini: MiniPlayerEpisode };

export type BrowseNowPlaying = {
  id: string;
  episode: MiniPlayerEpisode;
  progress: number;
  playing: boolean;
};

const categoryIcons: Record<string, Icon> = {
  CalendarDots: CalendarDotsIcon,
  FilmSlate: FilmSlateIcon,
  ListNumbers: ListNumbersIcon,
  ChartLineUp: ChartLineUpIcon,
  Microphone: MicrophoneIcon,
};

const tones: Record<string, TileTone> = {
  cpl: "violet",
  cha: "orange",
  cil: "blue",
  "harbor-city": "pink",
  lakeview: "mint",
  "bay-city": "blue",
  westport: "orange",
  northgate: "violet",
  daily: "blue",
  film: "pink",
  draft: "mint",
  fantasy: "orange",
  interviews: "violet",
};

export const leagueTile = (id: string): BrowseTile | undefined => {
  const league = leagueById(id);
  return league
    ? {
        id,
        kind: "league",
        name: league.name,
        to: `/browse/leagues/${id}`,
        tone: tones[id] ?? "violet",
        badge: league.badge,
        image: league.logo,
      }
    : undefined;
};

export const cityTile = (id: string): BrowseTile | undefined => {
  const city = cities.find((item) => item.id === id);
  return city
    ? {
        id,
        kind: "city",
        name: city.name,
        to: `/browse/cities/${id}`,
        tone: tones[id] ?? "pink",
        badge: city.badge,
        image: city.image,
      }
    : undefined;
};

export const categoryTile = (id: string): BrowseTile | undefined => {
  const category = categoryById(id);
  return category
    ? {
        id,
        kind: "category",
        name: category.name,
        to: `/browse/categories/${id}`,
        tone: tones[id] ?? "blue",
        badge: category.badge,
        icon: categoryIcons[category.icon],
      }
    : undefined;
};

const defined = <Item>(item: Item | undefined): item is Item =>
  item !== undefined;

/**
 * "Leagues and more" (PD-23 extras): leagues and cities of the followed teams
 * first, then live categories, then the rest. No geolocation.
 */
export const browseTiles = (withFollows: boolean): BrowseTile[] => {
  const followed = withFollows ? teams.filter((team) => team.followed) : [];
  const myLeagues = new Set(followed.map((team) => team.leagueId));
  const myCities = new Set(followed.map((team) => team.cityId).filter(defined));
  const all = [
    ...leagues.map((league) => leagueTile(league.id)),
    ...categories.map((category) => categoryTile(category.id)),
    ...cities.map((city) => cityTile(city.id)),
  ].filter(defined);
  const mine = (tile: BrowseTile) =>
    (tile.kind === "league" && myLeagues.has(tile.id)) ||
    (tile.kind === "city" && myCities.has(tile.id));
  const live = (tile: BrowseTile) => Boolean(tile.badge);
  return [
    ...all.filter(mine),
    ...all.filter((tile) => !mine(tile) && live(tile)),
    ...all.filter((tile) => !mine(tile) && !live(tile)),
  ];
};

// ── Shows, teams and playback ──

export const showsOfLeague = (leagueId: string) =>
  shows.filter(
    (show) =>
      show.leagueId === leagueId ||
      (show.teamId && teamById(show.teamId)?.leagueId === leagueId),
  );

export const teamsOfCity = (cityId: string) =>
  teams.filter((team) => team.cityId === cityId);

/** "Hawks · Daily" / "League · Draft": who it is about and how often. */
export const showMeta = (show: Show) => {
  const owner = show.teamId
    ? teamById(show.teamId)?.shortName
    : show.leagueId
      ? leagueById(show.leagueId)?.shortName
      : undefined;
  const cadence = show.daily
    ? "Daily"
    : (categoryById(show.categoryId)?.name ?? "Show");
  return [owner, cadence].filter(Boolean).join(" · ");
};

/** The newest episode of a show, ready to play. */
export const latestOfShow = (showId: string): BrowsePlayable | undefined => {
  const episode = episodesByShow(showId)[0];
  return episode
    ? { id: episode.id, mini: toMiniPlayerEpisode(episode) }
    : undefined;
};

/** A team plays its daily show's newest episode (or any of its shows). */
export const latestOfTeam = (teamId: string) => {
  const teamShows = shows
    .filter((show) => show.teamId === teamId)
    .sort((first, second) => Number(second.daily) - Number(first.daily));
  return teamShows.map((show) => latestOfShow(show.id)).find(defined);
};

export const playableEpisode = (id: string): BrowsePlayable | undefined => {
  const episode = episodeById(id);
  return episode ? { id, mini: toMiniPlayerEpisode(episode) } : undefined;
};

export const browseNowPlaying = (): BrowseNowPlaying => miniNowPlaying();
