import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { settingsNowPlaying, supportMocks } from "@/flows/_mocks/settings";

/** Support address and the short FAQ (E5-4). */
export function useSupportScreenData() {
  const variant = usePreviewVariant();
  const data = supportMocks[variant] ?? supportMocks.default;
  return { ...data, nowPlaying: settingsNowPlaying };
}
