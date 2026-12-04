// Mocks for the Browse tile pages (T-014): /browse/leagues/:id,
// /browse/cities/:id and /browse/categories/:id share one template (PD-23).
// Fictional data only.

import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import {
  cityById,
  episodesByShow,
  leagueById,
  shows,
  teams,
  toEpisodeRow,
  toMiniPlayerEpisode,
  categoryById,
} from "./catalog";
import type { Show, Team } from "./catalogTypes";
import {
  browseNowPlaying,
  categoryTile,
  cityTile,
  leagueTile,
  showMeta,
  showsOfLeague,
  teamsOfCity,
  type BrowseStatus,
  type TileKind,
} from "./browseShared";

type TileVariant = { status: BrowseStatus };

export const tileScreenMocks = {
  default: { status: "ready" },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, TileVariant>;

export type TileShow = {
  id: string;
  title: string;
  cover: string;
  meta: string;
  following: boolean;
};

export type TileTeam = {
  id: string;
  name: string;
  logo?: string;
  monogram: string;
  meta: string;
  following: boolean;
};

export type TileEpisode = {
  row: EpisodeRowData;
  showId: string;
  mini: MiniPlayerEpisode;
};

const toTileShow = (show: Show): TileShow => ({
  id: show.id,
  title: show.title,
  cover: show.cover,
  meta: showMeta(show),
  following: show.followed,
});

const toTileTeam = (team: Team, meta: string): TileTeam => ({
  id: team.id,
  name: team.name,
  logo: team.logo,
  monogram: team.monogram,
  meta,
  following: team.followed,
});

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

/** "Divisional round · 8 teams · 7 shows": live context first, when there is one. */
const withContext = (context: string | undefined, counts: string) =>
  context ? `${context} · ${counts}` : counts;

const kindNames: Record<TileKind, string> = {
  league: "league",
  city: "city",
  category: "category",
};

function tileContent(kind: TileKind, id: string) {
  if (kind === "league") {
    const tile = leagueTile(id);
    const leagueShows = showsOfLeague(id);
    const leagueTeams = teams.filter((team) => team.leagueId === id);
    return tile
      ? {
          tile,
          subtitle: withContext(
            leagueById(id)?.context,
            `${plural(leagueTeams.length, "team")} · ${plural(leagueShows.length, "show")}`,
          ),
          teamsFirst: false,
          showsTitle: "Shows",
          shows: leagueShows,
          teams: leagueTeams.map((team) =>
            toTileTeam(
              team,
              cityById(team.cityId ?? "")?.name ?? team.about.split(".")[0],
            ),
          ),
          episodes: [],
        }
      : undefined;
  }
  if (kind === "city") {
    const tile = cityTile(id);
    const cityTeams = teamsOfCity(id);
    const cityShows = shows.filter((show) =>
      cityTeams.some((team) => team.id === show.teamId),
    );
    return tile
      ? {
          tile,
          subtitle: `${plural(cityTeams.length, "team")} · ${plural(cityShows.length, "show")}`,
          teamsFirst: true,
          showsTitle: "Local shows",
          shows: cityShows,
          teams: cityTeams.map((team) =>
            toTileTeam(team, leagueById(team.leagueId)?.name ?? "Team"),
          ),
          episodes: [],
        }
      : undefined;
  }
  const tile = categoryTile(id);
  const categoryShows = shows.filter((show) => show.categoryId === id);
  return tile
    ? {
        tile,
        subtitle: withContext(
          categoryById(id)?.context,
          plural(categoryShows.length, "show"),
        ),
        teamsFirst: false,
        showsTitle: "Shows",
        shows: categoryShows,
        teams: [],
        episodes: categoryShows
          .flatMap((show) => episodesByShow(show.id).slice(0, 2))
          .slice(0, 6),
      }
    : undefined;
}

export function tilePage(kind: TileKind, id: string, variantName: string) {
  const variant: TileVariant =
    tileScreenMocks[variantName as keyof typeof tileScreenMocks] ??
    tileScreenMocks.default;
  const content = tileContent(kind, id);
  return {
    key: `${kind}:${id}:${variantName}`,
    kind,
    parentTo: "/browse",
    status: content ? variant.status : ("error" as BrowseStatus),
    errorTitle: content
      ? `Couldn't load this ${kindNames[kind]}`
      : `Couldn't find this ${kindNames[kind]}`,
    title: content?.tile.name ?? "",
    subtitle: content?.subtitle ?? "",
    tone: content?.tile.tone ?? "violet",
    badge: content?.tile.badge,
    image: content?.tile.image,
    icon: content?.tile.icon,
    teamsFirst: content?.teamsFirst ?? false,
    showsTitle: content?.showsTitle ?? "Shows",
    shows: (content?.shows ?? []).map(toTileShow),
    teams: content?.teams ?? [],
    episodes: (content?.episodes ?? []).map(
      (episode): TileEpisode => ({
        row: toEpisodeRow(episode),
        showId: episode.showId,
        mini: toMiniPlayerEpisode(episode),
      }),
    ),
    nowPlaying: browseNowPlaying(),
  };
}
