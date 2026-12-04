// Shared mock catalog for every screen's data hook. The records come from the
// content pack (demoContent.ts); this file only looks them up and maps them.
// Screens read it through their use<Screen>Data hook, never directly in UI.

import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import type { HostCardData } from "@/shared/ui/HostCard.types";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import type { NewsItemData } from "@/shared/ui/NewsCard.types";
import type { TeamTagData } from "@/shared/ui/TeamTag.types";
import type {
  Episode,
  Host,
  NewsItem,
  NowPlaying,
  Team,
  UserProfile,
} from "./catalogTypes";
import { demoContent } from "./demoContent";

export const {
  categories,
  cities,
  episodes,
  hosts,
  leagues,
  news,
  shorts,
  shows,
  teams,
} = demoContent;

const { name, initials, email } = demoContent.profile;
export const profile: UserProfile = { name, initials, email };

/** App-wide listening streak in days (PD-9). */
export const streakDays = 12;

/**
 * The same "now playing" on every screen (PD-27: playback is simulated).
 * Paused: nothing plays at app start (Home starts paused too); the
 * mini-player shows it with Play and the listening line at its progress.
 */
export const nowPlaying: NowPlaying = {
  episodeId: "e01",
  progress: 35,
  playing: false,
};

/**
 * Episodes waiting in the queue (the audio episodes up next in the Wave, see
 * player.ts). Episode rows carry it as `queued`, so the actions sheet offers
 * Remove from queue instead of Add to queue.
 */
export const queuedEpisodeIds = ["e03", "e06", "e09", "e12"];

// ── Lookups, so screens' data hooks stay small ──

const findById = <Item extends { id: string }>(list: Item[], id: string) =>
  list.find((item) => item.id === id);

export const leagueById = (id: string) => findById(leagues, id);
export const cityById = (id: string) => findById(cities, id);
export const categoryById = (id: string) => findById(categories, id);
export const teamById = (id: string) => findById(teams, id);
export const showById = (id: string) => findById(shows, id);
export const hostById = (id: string) => findById(hosts, id);
export const episodeById = (id: string) => findById(episodes, id);
export const newsById = (id: string) => findById(news, id);
export const shortById = (id: string) => findById(shorts, id);

export const followedTeams = () => teams.filter((team) => team.followed);
export const showsByTeam = (teamId: string) =>
  shows.filter((show) => show.teamId === teamId);
export const episodesByShow = (showId: string) =>
  episodes.filter((episode) => episode.showId === showId);
export const hostsByShow = (showId: string) =>
  hosts.filter((host) => host.showIds.includes(showId));
export const episodesInProgress = () =>
  episodes.filter((episode) => episode.progress !== undefined);

/** The team an episode belongs to (through its show), if any. */
export const teamOfEpisode = (episode: Episode) => {
  const show = showById(episode.showId);
  return show?.teamId ? teamById(show.teamId) : undefined;
};

/** Duration, or time left once started: what the right end of a meta line shows. */
export const episodeTime = (episode: Episode) =>
  episode.timeLeft ?? episode.duration;

// ── Mappers to shared UI props (PD-21 cards), so data hooks stay small ──

const leagueTag: TeamTagData = {
  name: leagues[0].shortName,
  logo: leagues[0].logo,
};

export const toTeamTag = (team: Team): TeamTagData => ({
  name: team.shortName,
  logo: team.logo,
  teamId: team.id,
});

/** Team tag of an episode: its team, or the league for league-wide shows. */
export const episodeTag = (episode: Episode): TeamTagData => {
  const team = teamOfEpisode(episode);
  return team ? toTeamTag(team) : leagueTag;
};

export const toEpisodeRow = (episode: Episode): EpisodeRowData => ({
  id: episode.id,
  title: episode.title,
  showName: showById(episode.showId)?.title ?? "",
  tag: episodeTag(episode),
  time: episodeTime(episode),
  duration: episode.duration,
  progress: episode.progress,
  queued: queuedEpisodeIds.includes(episode.id),
});

export const toNewsItem = (item: NewsItem): NewsItemData => {
  const team = teamById(item.teamId);
  return {
    id: item.id,
    headline: item.headline,
    image: item.image,
    time: item.time,
    tag: team ? toTeamTag(team) : leagueTag,
  };
};

export const toHostCard = ({ id, name, role, photo }: Host): HostCardData => ({
  id,
  name,
  role,
  photo,
});

/** What every MiniPlayer shows (the simulated "now playing"). */
export const toMiniPlayerEpisode = (episode: Episode): MiniPlayerEpisode => {
  const show = showById(episode.showId);
  return {
    title: episode.title,
    showName: show?.title ?? "",
    artwork: show?.cover ?? "",
    // Seconds, for the mini-player's seek readout ("12:40 / 24:00").
    duration: episode.durationSeconds,
  };
};

/** The catalog "now playing" as every mini-player starts (all flows share it). */
export const miniNowPlaying = () => {
  const episode = episodeById(nowPlaying.episodeId);
  return {
    id: nowPlaying.episodeId,
    episode: episode
      ? toMiniPlayerEpisode(episode)
      : { title: "", showName: "", artwork: "", duration: 0 },
    progress: nowPlaying.progress,
    playing: nowPlaying.playing,
  };
};
