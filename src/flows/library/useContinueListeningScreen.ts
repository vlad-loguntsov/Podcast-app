import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import type { useContinueListeningScreenData } from "./useContinueListeningScreenData";

type ContinueData = ReturnType<typeof useContinueListeningScreenData>;

/** Continue listening: Play resumes in the mini-player, ⋯ opens Episode actions. */
export function useContinueListeningScreen(data: ContinueData) {
  useDarkFirst();
  const onBack = useGoBack("/library");
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const episodes = useEpisodeActions(
    data.episodes,
    playback.play,
    playback.isPlaying,
  );

  // "Remove from Continue listening" in the sheet takes the row out (Undo brings it back).
  const started = data.episodes.filter(episodes.isStarted);

  return {
    onBack,
    empty: started.length === 0,
    rows: started.map(episodes.rowProps),
    episodeSheet: episodes.sheet,
    mini: playback.mini,
  };
}
