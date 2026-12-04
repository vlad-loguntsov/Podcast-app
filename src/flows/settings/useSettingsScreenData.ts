import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { settingsMocks, settingsNowPlaying } from "@/flows/_mocks/settings";

/** Profile, version and streak for the Settings tab, plus the simulated now playing. */
export function useSettingsScreenData() {
  const variant = usePreviewVariant();
  const data = settingsMocks[variant] ?? settingsMocks.default;
  return { ...data, nowPlaying: settingsNowPlaying };
}
