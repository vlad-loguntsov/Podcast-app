// View models of the Player flow (full player, queue, episode page). The
// screens' data hooks build them from the mock catalog; the flow's components
// receive them as props. Named playerTypes.ts: the pack reserves .types.ts
// for component companions.

import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import type { HostCardData } from "@/shared/ui/HostCard.types";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import type { TeamTagData } from "@/shared/ui/TeamTag.types";

declare module "@tanstack/history" {
  interface HistoryState {
    /** Set by the episode page's Play: the player starts this episode. */
    playEpisodeId?: string;
    /** Set by a team page's mix plate: the player plays that team's mix. */
    playMixTeamId?: string;
  }
}

export type PlayerStatus = "ready" | "loading" | "error" | "empty";

export type PlayerShow = {
  id: string;
  title: string;
  cover: string;
  /** "Show · Hawks · 4 episodes". */
  meta: string;
  followed: boolean;
};

export type PlayerEpisode = {
  id: string;
  title: string;
  showName: string;
  /** Square artwork: the show cover. */
  artwork: string;
  audio: string;
  /** Video episodes carry a clip and its poster. */
  video?: string;
  poster?: string;
  tag: TeamTagData;
  teamId?: string;
  /** "Today · 24 min". */
  meta: string;
  notes: string[];
  hosts: HostCardData[];
  show: PlayerShow;
  /** Other episodes of the same show. */
  moreEpisodes: EpisodeRowData[];
  /** The same episode as a feed row (queue, Up next). */
  row: EpisodeRowData;
  /** Where listening starts, 0–100 (resume). */
  startProgress: number;
};

export type PlayerData = {
  status: PlayerStatus;
  mixName: string;
  queue: PlayerEpisode[];
  currentIndex: number;
  notice?: string;
  /** Every catalog episode, so "More episodes" and Up next can start any of them. */
  episodesById: Record<string, PlayerEpisode>;
};

export type QueueItem = {
  id: string;
  title: string;
  showName: string;
  showId: string;
  artwork: string;
  /** Left of the meta line: "Played · <show>", "Now playing · 8:24 / 24:00" or the show. */
  meta: string;
  /** Right end of the meta line: duration or time left; empty for the current item. */
  time: string;
  /** Listening progress 0–100 (started above 0: the actions sheet offers Resume). */
  progress: number;
};

export type QueueData = {
  status: PlayerStatus;
  mixName: string;
  history: QueueItem[];
  current?: QueueItem;
  upcoming: QueueItem[];
};

export type EpisodePageData = {
  status: PlayerStatus;
  episode?: PlayerEpisode;
  /** What the mini-player shows: playback continues there (PD-17). */
  nowPlaying: MiniPlayerEpisode;
  /** Its episode id: that row in More episodes shows Pause while it plays. */
  nowPlayingId?: string;
  nowPlayingProgress: number;
  nowPlayingActive: boolean;
};
