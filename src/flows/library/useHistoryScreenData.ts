import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { historyMocks, libraryNowPlaying } from "@/flows/_mocks/library";

/** Played episodes grouped Today / This week / Earlier, and the simulated now playing. */
export function useHistoryScreenData() {
  const variant = usePreviewVariant();
  const mock =
    historyMocks[variant as keyof typeof historyMocks] ?? historyMocks.default;
  return { ...mock, key: variant, nowPlaying: libraryNowPlaying };
}
