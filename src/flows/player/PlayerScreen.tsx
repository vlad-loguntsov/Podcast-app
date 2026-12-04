import { PlayerView } from "./PlayerView";
import { usePlayerScreen } from "./usePlayerScreen";
import { usePlayerScreenData } from "./usePlayerScreenData";

/**
 * Full player (/player, E3-4, E3-6, E3-8): opened from the mini-player or the
 * Home deck. The view remounts when the mix changes, so playback starts fresh.
 */
export default function PlayerScreen() {
  const data = usePlayerScreenData();
  const { viewKey } = usePlayerScreen(data);
  return <PlayerView key={viewKey} data={data} />;
}
