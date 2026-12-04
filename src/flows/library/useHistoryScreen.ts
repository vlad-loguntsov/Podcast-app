import { useState } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import type { useHistoryScreenData } from "./useHistoryScreenData";

type HistoryData = ReturnType<typeof useHistoryScreenData>;

/**
 * History: Play plays again in the mini-player, ⋯ opens Episode actions,
 * Clear (header) → confirm → the list empties. Clearing is simulated locally
 * and resets with the preview state.
 */
export function useHistoryScreen(data: HistoryData) {
  useDarkFirst();
  const onBack = useGoBack("/library");
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [cleared, setCleared] = useState<string>();
  const groups = cleared === data.key ? [] : data.groups;
  const episodes = useEpisodeActions(
    groups.flatMap((group) => group.episodes),
    playback.play,
    playback.isPlaying,
  );

  return {
    onBack,
    empty: groups.length === 0,
    groups: groups.map((group) => ({
      title: group.title,
      rows: group.episodes.map(episodes.rowProps),
    })),
    episodeSheet: episodes.sheet,
    openConfirm: () => setConfirmOpen(true),
    confirm: {
      open: confirmOpen,
      onOpenChange: setConfirmOpen,
      onConfirm: () => {
        setCleared(data.key);
        toast("History cleared");
      },
    },
    mini: playback.mini,
  };
}
