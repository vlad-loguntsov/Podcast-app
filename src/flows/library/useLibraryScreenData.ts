import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  continueMocks,
  historyMocks,
  libraryLatest,
  libraryMocks,
  libraryNowPlaying,
} from "@/flows/_mocks/library";

/**
 * Library tab data: the pinned rows' summaries, the follows (most recently
 * followed first), the episodes the library search also looks through
 * (Continue listening and History) and the simulated now playing.
 */
export function useLibraryScreenData() {
  const variant = usePreviewVariant();
  const mock =
    libraryMocks[variant as keyof typeof libraryMocks] ?? libraryMocks.default;
  const loaded = mock.status === "ready";
  return {
    ...mock,
    key: variant,
    nowPlaying: libraryNowPlaying,
    /** Each follow's newest episode, by follow id (Play latest). */
    latestByFollow: libraryLatest,
    continueEpisodes: loaded ? continueMocks.default.episodes : [],
    historyEpisodes: loaded
      ? historyMocks.default.groups.flatMap((group) => group.episodes)
      : [],
  };
}
