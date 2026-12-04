import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useRetry } from "@/flows/_shell/useRetry";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";

/** Shared behaviour of the Terms and Privacy pages: back, share, retry, mini-player. */
export function useLegalPage({
  nowPlaying,
  title,
}: {
  nowPlaying: PlaybackState;
  title: string;
}) {
  useDarkFirst();
  const goBack = useGoBack("/settings");
  const retry = useRetry();
  const { mini } = useMiniPlayback(nowPlaying);
  const shareLink = useShare();
  // The phone's share sheet with this page's address (desktop copies it).
  const share = () => shareLink(title);
  return { goBack, share, retry, mini };
}
