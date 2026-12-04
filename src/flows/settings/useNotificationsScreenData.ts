import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  notificationsMocks,
  settingsNowPlaying,
} from "@/flows/_mocks/settings";

/** The three notification switches, same as onboarding (PD-29). */
export function useNotificationsScreenData() {
  const variant = usePreviewVariant();
  const data = notificationsMocks[variant] ?? notificationsMocks.default;
  return { ...data, nowPlaying: settingsNowPlaying };
}
