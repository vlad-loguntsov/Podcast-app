import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  episodeById,
  episodeTime,
  nowPlaying,
  showById,
} from "@/flows/_mocks/catalog";
import { queueMocks } from "@/flows/_mocks/player";
import { formatTime } from "./formatTime";
import type { QueueData, QueueItem } from "./playerTypes";

const toQueueItem = (
  id: string,
  kind: "history" | "current" | "upcoming",
): QueueItem => {
  const episode = episodeById(id);
  const show = episode ? showById(episode.showId) : undefined;
  const showName = show?.title ?? "";
  const progress =
    id === nowPlaying.episodeId
      ? nowPlaying.progress
      : (episode?.progress ?? 0);
  const total = episode?.durationSeconds ?? 0;
  return {
    id,
    title: episode?.title ?? "",
    showName,
    showId: episode?.showId ?? "",
    artwork: show?.cover ?? "",
    meta:
      kind === "history"
        ? `Played · ${showName}`
        : kind === "current"
          ? `Now playing · ${formatTime((total * progress) / 100)} / ${formatTime(total)}`
          : showName,
    time: kind === "current" || !episode ? "" : episodeTime(episode),
    progress,
  };
};

/**
 * Data of the queue (E3-7, PD-14): the current mix split into history
 * (played, shown above and faded), the current item and what plays next.
 */
export function useQueueScreenData(): QueueData {
  const variant = usePreviewVariant();
  return useMemo(() => {
    const mock =
      queueMocks[variant as keyof typeof queueMocks] ?? queueMocks.default;
    const ids = mock.queueIds;
    const currentId = ids[mock.currentIndex];
    return {
      status: mock.status,
      mixName: mock.mixName,
      history: ids
        .slice(0, mock.currentIndex)
        .map((id) => toQueueItem(id, "history")),
      current: currentId ? toQueueItem(currentId, "current") : undefined,
      upcoming: ids
        .slice(mock.currentIndex + 1)
        .map((id) => toQueueItem(id, "upcoming")),
    };
  }, [variant]);
}
