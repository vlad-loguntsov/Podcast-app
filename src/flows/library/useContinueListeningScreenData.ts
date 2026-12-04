import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { continueMocks, libraryNowPlaying } from "@/flows/_mocks/library";

/** Started episodes, most recently played first, and the simulated now playing. */
export function useContinueListeningScreenData() {
  const variant = usePreviewVariant();
  const mock =
    continueMocks[variant as keyof typeof continueMocks] ??
    continueMocks.default;
  return { ...mock, key: variant, nowPlaying: libraryNowPlaying };
}
