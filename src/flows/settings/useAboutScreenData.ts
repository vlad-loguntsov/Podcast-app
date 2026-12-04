import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { aboutMocks, settingsNowPlaying } from "@/flows/_mocks/settings";

/** App name, version and credits (E5-3). */
export function useAboutScreenData() {
  const variant = usePreviewVariant();
  const data = aboutMocks[variant] ?? aboutMocks.default;
  return { ...data, nowPlaying: settingsNowPlaying };
}
