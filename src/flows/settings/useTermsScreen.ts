import type { PlaybackState } from "@/shared/hooks/useMiniPlayback";
import { useLegalPage } from "./useLegalPage";

/** Terms page behaviour (same as Privacy). */
export function useTermsScreen(options: {
  nowPlaying: PlaybackState;
  title: string;
}) {
  return useLegalPage(options);
}
