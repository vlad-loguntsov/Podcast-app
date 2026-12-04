// Mocks for Browse search (T-014, PD-23): recent searches and a mock matcher
// that understands nicknames ("hawks"), abbreviations ("HCH") and city names
// ("lakeview" → its teams). A developer replaces `searchCatalog` with the
// real search.

import {
  cities,
  episodes,
  hosts,
  leagueById,
  showById,
  shows,
  teamById,
  teams,
} from "./catalog";
import {
  latestOfShow,
  latestOfTeam,
  playableEpisode,
  teamsOfCity,
  type BrowsePlayable,
} from "./browseShared";
import { demoContent } from "./demoContent";

export type SearchKind = "team" | "show" | "episode" | "host" | "city";

export type SearchItem = {
  id: string;
  kind: SearchKind;
  title: string;
  /** Type label + context: "Team · Coastal Pro League". */
  label: string;
  image?: string;
  monogram: string;
  to: string;
  /** What Play on the Top result starts; cities have none. */
  play?: BrowsePlayable;
};

export type SearchResults = {
  /** The best match (the music-app "Top result"), only in the All filter. */
  top?: SearchItem;
  /** When the top result is a city: all of its teams, listed right away. */
  cityTeams?: { title: string; items: SearchItem[] };
  /** Every match in rank order, the top result included. */
  items: SearchItem[];
};

export type RecentSearch = {
  id: string;
  query: string;
  label: string;
  image?: string;
  monogram: string;
  /** Decides the picture's shape (D10). */
  kind: "team" | "show" | "episode" | "host" | "city";
};

const { examples } = demoContent.search;

type SearchVariant = { query: string; recent: boolean };

export const searchScreenMocks = {
  default: { query: "", recent: true },
  results: { query: examples.name, recent: true },
  "results-city": { query: examples.city, recent: true },
  "results-abbreviation": { query: examples.abbreviation, recent: true },
  "no-results": { query: "zzq", recent: true },
  "empty-recent": { query: "", recent: false },
} satisfies Record<string, SearchVariant>;

type Entry = SearchItem & { terms: string[]; priority: number };

const initials = (name: string) =>
  name
    .split(/\s+/u)
    .map((word) => word.charAt(0))
    .join("");

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

/** Ties go to the broader thing: a city, then a team, show, host, episode. */
const priority: Record<SearchKind, number> = {
  city: 5,
  team: 4,
  show: 3,
  host: 2,
  episode: 1,
};

const index: Entry[] = [
  ...cities.map((city): Entry => {
    const cityTeams = teamsOfCity(city.id);
    const cityShows = shows.filter((show) =>
      cityTeams.some((team) => team.id === show.teamId),
    );
    return {
      id: city.id,
      kind: "city",
      title: city.name,
      label: `City · ${plural(cityTeams.length, "team")} · ${plural(cityShows.length, "show")}`,
      image: city.image,
      monogram: city.name.charAt(0),
      to: `/browse/cities/${city.id}`,
      terms: [city.name, initials(city.name)],
      priority: priority.city,
    };
  }),
  ...teams.map((team): Entry => {
    const city = cities.find((item) => item.id === team.cityId);
    return {
      id: team.id,
      kind: "team",
      title: team.name,
      label: `Team · ${leagueById(team.leagueId)?.name ?? ""}`,
      image: team.logo,
      monogram: team.monogram,
      to: `/teams/${team.id}`,
      play: latestOfTeam(team.id),
      terms: [team.name, team.shortName, initials(team.name), city?.name ?? ""],
      priority: priority.team,
    };
  }),
  ...shows.map((show): Entry => {
    const team = show.teamId ? teamById(show.teamId) : undefined;
    return {
      id: show.id,
      kind: "show",
      title: show.title,
      label: `Show · ${team?.shortName ?? leagueById(show.leagueId ?? "")?.shortName ?? ""}`,
      image: show.cover,
      monogram: show.title.charAt(0),
      to: `/shows/${show.id}`,
      play: latestOfShow(show.id),
      terms: [show.title, team?.shortName ?? ""],
      priority: priority.show,
    };
  }),
  ...hosts.map((host): Entry => {
    const firstShow = showById(host.showIds[0]);
    const team = firstShow?.teamId ? teamById(firstShow.teamId) : undefined;
    return {
      id: host.id,
      kind: "host",
      title: host.name,
      label: `Host · ${firstShow?.title ?? ""}`,
      image: host.photo,
      monogram: initials(host.name),
      to: `/hosts/${host.id}`,
      play: firstShow ? latestOfShow(firstShow.id) : undefined,
      terms: [host.name, team?.shortName ?? ""],
      priority: priority.host,
    };
  }),
  ...episodes.map((episode): Entry => {
    const show = showById(episode.showId);
    const team = show?.teamId ? teamById(show.teamId) : undefined;
    return {
      id: episode.id,
      kind: "episode",
      title: episode.title,
      label: `Episode · ${show?.title ?? ""} · ${episode.duration}`,
      image: show?.cover,
      monogram: (show?.title ?? episode.title).charAt(0),
      to: `/episodes/${episode.id}`,
      play: playableEpisode(episode.id),
      terms: [episode.title, show?.title ?? "", team?.shortName ?? ""],
      priority: priority.episode,
    };
  }),
];

/** 100 exact term, 80 term starts with the query, 60 a word starts with it, 0 none. */
const score = (entry: Entry, query: string) =>
  Math.max(
    ...entry.terms
      .filter(Boolean)
      .map((term) => term.toLowerCase())
      .map((term) =>
        term === query
          ? 100
          : term.startsWith(query)
            ? 80
            : term.split(/\s+/u).some((word) => word.startsWith(query))
              ? 60
              : 0,
      ),
  );

const toItem = (entry: Entry): SearchItem => ({
  id: entry.id,
  kind: entry.kind,
  title: entry.title,
  label: entry.label,
  image: entry.image,
  monogram: entry.monogram,
  to: entry.to,
  play: entry.play,
});

/** The mock search: one ranked list, the best match on top. */
export function searchCatalog(raw: string): SearchResults {
  const query = raw.trim().toLowerCase();
  if (!query) return { items: [] };
  const ranked = index
    .map((entry) => ({ entry, score: score(entry, query) }))
    .filter((match) => match.score > 0)
    .sort(
      (first, second) =>
        second.score - first.score ||
        second.entry.priority - first.entry.priority,
    )
    .map((match) => match.entry);
  const top = ranked[0];
  const cityTeams =
    top?.kind === "city"
      ? {
          title: `Teams in ${top.title}`,
          items: index
            .filter(
              (entry) =>
                entry.kind === "team" &&
                teamsOfCity(top.id).some((team) => team.id === entry.id),
            )
            .map(toItem),
        }
      : undefined;
  return {
    top: top ? toItem(top) : undefined,
    cityTeams,
    items: ranked.map(toItem),
  };
}

const recentSearches: RecentSearch[] = demoContent.search.recent;

export function searchPage(variantName: string) {
  const variant: SearchVariant =
    searchScreenMocks[variantName as keyof typeof searchScreenMocks] ??
    searchScreenMocks.default;
  return {
    key: variantName,
    initialQuery: variant.query,
    recent: variant.recent ? recentSearches : [],
  };
}
