import { useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  episodeById,
  nowPlaying,
  toMiniPlayerEpisode,
} from "@/flows/_mocks/catalog";
import { episodeMocks, toPlayerEpisode } from "@/flows/_mocks/player";
import type { EpisodePageData, PlayerEpisode } from "./playerTypes";

/**
 * Data of the episode page (E3-4, E3-5, E3-7): the episode from the route
 * (the video preview forces a video episode) and the simulated "now playing"
 * that continues in the mini-player.
 */
export function useEpisodeScreenData(): EpisodePageData {
  const variant = usePreviewVariant();
  const { id } = useParams({ strict: false });
  return useMemo(() => {
    const mock =
      episodeMocks[variant as keyof typeof episodeMocks] ??
      episodeMocks.default;
    const forced = "episodeId" in mock ? mock.episodeId : undefined;
    const source = episodeById(forced ?? id ?? "");
    const episode: PlayerEpisode | undefined = source
      ? toPlayerEpisode(source)
      : undefined;
    const playing = episodeById(nowPlaying.episodeId);
    return {
      status: episode ? mock.status : "error",
      episode,
      nowPlaying: playing
        ? toMiniPlayerEpisode(playing)
        : { title: "", showName: "", artwork: "", duration: 0 },
      nowPlayingId: nowPlaying.episodeId,
      nowPlayingProgress: nowPlaying.progress,
      nowPlayingActive: nowPlaying.playing,
    };
  }, [variant, id]);
}
