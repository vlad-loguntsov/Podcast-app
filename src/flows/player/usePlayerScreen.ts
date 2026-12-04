import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { PlayerData } from "./playerTypes";

/** Player screen behaviour: dark-first, and a fresh view per mix and state. */
export function usePlayerScreen(data: PlayerData) {
  useDarkFirst();
  const current = data.queue[data.currentIndex];
  return {
    viewKey: [data.status, data.mixName, current?.id, data.notice].join("|"),
  };
}
