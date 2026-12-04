import { useLocation } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { showById, episodeById } from "@/flows/_mocks/catalog";
import {
  playerEpisodesById,
  playerMocks,
  teamMix,
  waveUpcomingIds,
} from "@/flows/_mocks/player";
import type { PlayerData, PlayerEpisode } from "./playerTypes";

/**
 * Data of the full player: the current mix (queue with history), where it
 * stands and its status. When an episode page started an episode it arrives
 * in the navigation state and plays first, followed by the wave. A team
 * page's mix plate passes the team instead: the player plays that team's mix.
 */
export function usePlayerScreenData(): PlayerData {
  const variant = usePreviewVariant();
  const startEpisodeId = useLocation({
    select: (location) => location.state.playEpisodeId,
  });
  const mixTeamId = useLocation({
    select: (location) => location.state.playMixTeamId,
  });
  return useMemo(() => {
    const episodesById: Record<string, PlayerEpisode> = playerEpisodesById();
    const mock =
      playerMocks[variant as keyof typeof playerMocks] ?? playerMocks.default;
    const mix =
      variant === "default" && mixTeamId ? teamMix(mixTeamId) : undefined;
    if (mix)
      return {
        status: mock.status,
        mixName: mix.mixName,
        queue: mix.ids.map((id) => episodesById[id]),
        currentIndex: 0,
        episodesById,
      };
    const started =
      variant === "default" && startEpisodeId
        ? episodeById(startEpisodeId)
        : undefined;
    const queueIds = started
      ? [started.id, ...waveUpcomingIds.filter((id) => id !== started.id)]
      : mock.queueIds;
    return {
      status: mock.status,
      mixName: started
        ? (showById(started.showId)?.title ?? mock.mixName)
        : mock.mixName,
      queue: queueIds.map((id) => episodesById[id]),
      currentIndex: started ? 0 : mock.currentIndex,
      notice: "notice" in mock ? mock.notice : undefined,
      episodesById,
    };
  }, [variant, startEpisodeId, mixTeamId]);
}
