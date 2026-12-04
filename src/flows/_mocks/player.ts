// Screen mocks for the Player flow (T-011): the full player, the queue and the
// episode page. Fictional data only. Episodes come from the shared catalog by
// id; the screens' data hooks map them to view models.

import {
  episodeTag,
  episodes,
  episodesByShow,
  hostsByShow,
  showById,
  showsByTeam,
  teamById,
  teamOfEpisode,
  toEpisodeRow,
  toHostCard,
} from "./catalog";
import type { Episode } from "./catalogTypes";

export type PlayerStatus = "ready" | "loading" | "error" | "empty";

export type PlayerMock = {
  status: PlayerStatus;
  /** "Playing from: <mix>". */
  mixName: string;
  /** Played items first, then the current one, then what plays next. */
  queueIds: string[];
  /** Index of the current episode in queueIds. */
  currentIndex: number;
  /** Notice above the controls (end of a finite mix, PD-17). */
  notice?: string;
};

/** Index of e01 (the catalog nowPlaying) in the wave. */
const WAVE_CURRENT = 4;

/**
 * The Wave as it stands now: four played, e01 playing (the catalog
 * nowPlaying), the rest next. Audio only: video episodes never join the wave
 * (they play from their show, the feed or the episode page).
 */
const waveIds = [
  "e14",
  "e07",
  "e10",
  "e02",
  "e01",
  "e03",
  "e09",
  "e06",
  "e12",
  "e17",
  "e18",
];

export const playerMocks = {
  default: {
    status: "ready",
    mixName: "Your wave",
    queueIds: waveIds,
    currentIndex: WAVE_CURRENT,
  },
  loading: {
    status: "loading",
    mixName: "Your wave",
    queueIds: waveIds,
    currentIndex: WAVE_CURRENT,
  },
  error: {
    status: "error",
    mixName: "Your wave",
    queueIds: waveIds,
    currentIndex: WAVE_CURRENT,
  },
  empty: {
    status: "empty",
    mixName: "Your wave",
    queueIds: [],
    currentIndex: 0,
  },
  "end-of-mix": {
    status: "ready",
    mixName: "Your wave",
    queueIds: ["e06", "e14", "e13", "e03", "e02", "e09", "e12", "e17", "e18"],
    currentIndex: 3,
    notice: `Your ${teamById("hawks")?.shortName} mix is over. Continuing with your wave`,
  },
  // A video episode plays from its show, not from the wave (audio only).
  video: {
    status: "ready",
    mixName: showById("hawks-film-room")?.title ?? "",
    queueIds: ["e05", "e13"],
    currentIndex: 0,
  },
} satisfies Record<string, PlayerMock>;

/**
 * A team's mix as the player plays it (T-036, from the team page's mix
 * plate): "<Team> mix", the audio episodes of the team's shows. Video
 * episodes stay out, like in the wave (D18).
 */
export const teamMix = (teamId: string) => {
  const team = teamById(teamId);
  if (!team) return undefined;
  const ids = showsByTeam(teamId)
    .flatMap((show) => episodesByShow(show.id))
    .filter((episode) => !episode.video)
    .map((episode) => episode.id);
  return ids.length ? { mixName: `${team.shortName} mix`, ids } : undefined;
};

/** Upcoming wave episodes, used when an episode page starts a new episode. */
export const waveUpcomingIds = waveIds.slice(WAVE_CURRENT + 1);

export const queueMocks = {
  default: playerMocks.default,
  empty: playerMocks.empty,
  loading: { ...playerMocks.default, status: "loading" },
  error: { ...playerMocks.default, status: "error" },
} satisfies Record<string, PlayerMock>;

export type EpisodePageMock = {
  status: PlayerStatus;
  /** Forces an episode (the video preview); otherwise the route :id wins. */
  episodeId?: string;
};

export const episodeMocks = {
  default: { status: "ready" },
  video: { status: "ready", episodeId: "e11" },
  error: { status: "error" },
  loading: { status: "loading" },
} satisfies Record<string, EpisodePageMock>;

// ── Mappers: catalog episode → the Player flow's view model ──
// (Return shapes match src/flows/player/playerTypes.ts; the data hooks type them.)

const showMeta = (showId: string) => {
  const show = showById(showId);
  const team = show?.teamId ? teamById(show.teamId) : undefined;
  const count = episodesByShow(showId).length;
  return ["Show", team?.shortName ?? "League", `${count} episodes`].join(" · ");
};

export const toPlayerEpisode = (episode: Episode) => {
  const show = showById(episode.showId);
  const team = teamOfEpisode(episode);
  return {
    id: episode.id,
    title: episode.title,
    showName: show?.title ?? "",
    artwork: show?.cover ?? "",
    audio: episode.audio,
    video: episode.video,
    poster: episode.poster,
    tag: episodeTag(episode),
    teamId: team?.id,
    meta: `${episode.published} · ${episode.duration}`,
    notes: episode.notes ?? [episode.description],
    hosts: hostsByShow(episode.showId).map(toHostCard),
    show: {
      id: episode.showId,
      title: show?.title ?? "",
      cover: show?.cover ?? "",
      meta: showMeta(episode.showId),
      followed: show?.followed ?? false,
    },
    moreEpisodes: episodesByShow(episode.showId)
      .filter((other) => other.id !== episode.id)
      .slice(0, 4)
      .map(toEpisodeRow),
    row: toEpisodeRow(episode),
    startProgress: episode.progress ?? 0,
  };
};

export const playerEpisodesById = () =>
  Object.fromEntries(
    episodes.map((episode) => [episode.id, toPlayerEpisode(episode)]),
  );
