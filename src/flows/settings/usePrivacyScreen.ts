import type { PlaybackState } from "@/shared/hooks/useMiniPlayback";
import { useLegalPage } from "./useLegalPage";

/** Privacy page behaviour (same as Terms). */
export function usePrivacyScreen(options: {
  nowPlaying: PlaybackState;
  title: string;
}) {
  return useLegalPage(options);
}
