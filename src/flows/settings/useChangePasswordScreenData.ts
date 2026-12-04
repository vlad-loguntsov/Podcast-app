import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  changePasswordMocks,
  settingsNowPlaying,
} from "@/flows/_mocks/settings";

/** Whether the (simulated) server accepts the current password. */
export function useChangePasswordScreenData() {
  const variant = usePreviewVariant();
  const data = changePasswordMocks[variant] ?? changePasswordMocks.default;
  return { ...data, variant, nowPlaying: settingsNowPlaying };
}
