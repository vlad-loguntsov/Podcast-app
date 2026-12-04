import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useGoBack } from "@/shared/hooks/useGoBack";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";

/** Support page behaviour: back and the simulated mini-player. */
export function useSupportScreen({
  nowPlaying,
}: {
  nowPlaying: PlaybackState;
}) {
  useDarkFirst();
  const goBack = useGoBack("/settings");
  const { mini } = useMiniPlayback(nowPlaying);
  return { goBack, mini };
}
