// Onboarding mocks (T-018): leagues, teams, shows and alerts the user picks
// from while building their deck, plus one start point per review state.
// The Coastal Pro League comes from the shared catalog; the other leagues and
// their clubs exist only in onboarding (demoContent.ts).

import {
  BaseballIcon,
  BasketballIcon,
  FootballIcon,
  GraduationCapIcon,
  HockeyIcon,
  SoccerBallIcon,
  WaveformIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import type { DeckEpisode, DeckMediaCardData } from "@/shared/ui/Deck.types";
import {
  episodeById,
  episodes,
  leagues as catalogLeagues,
  showById,
  shows as catalogShows,
  teams as catalogTeams,
} from "./catalog";
import type { Episode } from "./catalogTypes";
import { demoContent } from "./demoContent";
import type {
  OnboardingData,
  OnboardingLeague,
  OnboardingShow,
  OnboardingTeam,
} from "./onboardingTypes";

export type * from "./onboardingTypes";

const { clubs, covers } = demoContent.onboarding;
const AUDIO = episodes[0].audio;

// ── Leagues ──

const cpl = catalogLeagues[0];

const SPORT_ICONS: Record<string, Icon> = {
  Football: FootballIcon,
  Basketball: BasketballIcon,
  Baseball: BaseballIcon,
  Hockey: HockeyIcon,
  College: GraduationCapIcon,
  Soccer: SoccerBallIcon,
};

const leagues: OnboardingLeague[] = demoContent.onboarding.leagues.map(
  (league) => ({ ...league, icon: SPORT_ICONS[league.sport] }),
);

// ── Deck cards ──

const toDeckEpisode = (episode: Episode): DeckEpisode => {
  const show = showById(episode.showId);
  return {
    id: episode.id,
    title: episode.title,
    showId: episode.showId,
    showName: show?.title ?? "",
    duration: episode.duration,
    durationSeconds: episode.durationSeconds,
    audio: episode.audio,
    artwork: show?.cover ?? "",
  };
};

/** Same card as Home's team mix, so the final deck matches Home. */
const teamCard = (
  id: string,
  shortName: string,
  cover: string,
  logo: string | undefined,
  deckEpisodes: DeckEpisode[],
  newCount?: number,
): DeckMediaCardData => ({
  kind: "media",
  id,
  role: "mix",
  title: `${shortName} mix`,
  cover,
  tags: [
    logo
      ? { kind: "team", label: shortName, logo }
      : { kind: "topic", label: shortName, icon: WaveformIcon },
    ...(newCount ? [{ kind: "new" as const, label: `${newCount} new` }] : []),
  ],
  episodes: deckEpisodes,
});

/** Covers of the clubs without their own art, by the league's sport. */
const coverFor = (leagueId: string, i: number) => {
  const leagueCovers = covers[leagueId] ?? covers[cpl.id];
  return leagueCovers[i % leagueCovers.length];
};

const HOME_EPISODES: Record<string, string[]> = {
  hawks: ["e06", "e05"],
  bears: ["e07", "e08"],
  ravens: ["e04", "e09"],
};

// ── Teams and shows ──

const catalogTeamCards: OnboardingTeam[] = catalogTeams.map((team, i) => {
  const ownEpisodes = (
    HOME_EPISODES[team.id] ??
    episodes
      .filter((episode) => showById(episode.showId)?.teamId === team.id)
      .map((episode) => episode.id)
  ).map((id) => toDeckEpisode(episodeById(id)!));
  return {
    id: team.id,
    name: team.name,
    shortName: team.shortName,
    leagueId: team.leagueId,
    logo: team.logo,
    monogram: team.monogram,
    card: teamCard(
      team.id,
      team.shortName,
      team.card ?? coverFor(team.leagueId, i),
      team.logo,
      ownEpisodes.length
        ? ownEpisodes
        : [
            {
              id: `${team.id}-ep1`,
              title: `${team.shortName} Daily: the week ahead`,
              showId: `${team.id}-daily`,
              showName: `${team.shortName} Daily`,
              duration: "21 min",
              durationSeconds: 1260,
              audio: AUDIO,
              artwork: coverFor(team.leagueId, i),
            },
          ],
      team.newCount,
    ),
  };
});

const extraTeams: OnboardingTeam[] = clubs.map(
  ({ id, name, shortName, leagueId, logo }, i) => {
    const cover = coverFor(leagueId, i);
    return {
      id,
      name,
      shortName,
      leagueId,
      logo,
      monogram: shortName[0],
      card: teamCard(id, shortName, cover, logo, [
        {
          id: `${id}-ep1`,
          title: `${shortName} Daily: the week ahead`,
          showId: `${id}-daily`,
          showName: `${shortName} Daily`,
          duration: "21 min",
          durationSeconds: 1260,
          audio: AUDIO,
          artwork: cover,
        },
      ]),
    };
  },
);

const teams: OnboardingTeam[] = [...catalogTeamCards, ...extraTeams];

const catalogTeamShows: OnboardingShow[] = catalogShows.map((show) => ({
  id: show.id,
  title: show.title,
  teamId: show.teamId,
  leagueId: show.teamId ? undefined : show.leagueId,
  daily: show.daily,
}));

// Catalog clubs without a show of their own, and the extra clubs, get a
// daily show and a postgame show.
const generatedShows: OnboardingShow[] = teams
  .filter((team) => !catalogShows.some((show) => show.teamId === team.id))
  .flatMap((team) => [
    {
      id: `${team.id}-daily`,
      title: `${team.shortName} Daily`,
      teamId: team.id,
      daily: true,
    },
    {
      id: `${team.id}-postgame`,
      title: `${team.shortName} Postgame`,
      teamId: team.id,
      daily: false,
    },
  ]);

const leagueShows: OnboardingShow[] = leagues
  .filter((league) => league.id !== cpl.id)
  .map((league) => ({
    id: `${league.id}-tonight`,
    title: `${league.sport} Tonight`,
    leagueId: league.id,
    daily: false,
  }));

const shows = [...catalogTeamShows, ...generatedShows, ...leagueShows];

// ── Wave card (same as Home's) ──

const waveCard: DeckMediaCardData = {
  kind: "media",
  id: "wave",
  role: "wave",
  title: "Your teams today",
  cover: "/brand/wave-card.webp",
  tags: [
    { kind: "topic", label: "Wave", icon: WaveformIcon },
    { kind: "new", label: "4 new" },
  ],
  // Audio only, as Home's wave (video episodes never join the wave).
  episodes: ["e01", "e02", "e09", "e03"].map((id) =>
    toDeckEpisode(episodeById(id)!),
  ),
};

// ── States ──

const base: OnboardingData = {
  status: "ready",
  leagues,
  teams,
  shows,
  alerts: [
    {
      id: "new-episodes",
      label: "New episodes",
      description: "From your teams' daily shows",
      on: true,
    },
    {
      id: "game-day",
      label: "Game day and playoffs",
      description: "Before big games and series",
      on: true,
    },
    {
      id: "breaking",
      label: "Breaking news",
      description: "Trades and injuries",
      on: false,
    },
  ],
  waveCard,
  newEpisodes: 12,
  start: { step: "intro", leagueIds: [], teamIds: [], showIds: [], query: "" },
};

const picked = {
  leagueIds: [cpl.id, "mhl"],
  teamIds: ["hawks", "bears", "ravens"],
  showIds: ["hawks-daily", "bears-today", "ravens-weekly", "hawks-film-room"],
  query: "",
};

export const onboardingMocks = {
  default: base,
  leagues: {
    ...base,
    start: { ...base.start, step: "leagues", leagueIds: [cpl.id, "mhl"] },
  },
  teams: { ...base, start: { ...picked, step: "teams", showIds: [] } },
  shows: { ...base, start: { ...picked, step: "shows" } },
  notifications: { ...base, start: { ...picked, step: "notifications" } },
  ready: { ...base, start: { ...picked, step: "ready" } },
  /** Team search with no match. */
  empty: {
    ...base,
    start: {
      ...picked,
      step: "teams",
      teamIds: [],
      showIds: [],
      query: "Zephyrs",
    },
  },
  loading: {
    ...base,
    status: "loading",
    start: { ...base.start, step: "leagues" },
  },
  error: {
    ...base,
    status: "error",
    start: { ...base.start, step: "leagues" },
  },
} satisfies Record<string, OnboardingData>;
