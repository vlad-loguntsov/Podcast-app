import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useAccountBlockedScreenData } from "./useAccountBlockedScreenData";

/** Your account is blocked (E6-3): writing to support opens the mail app. */
export function useAccountBlockedScreen(
  data: ReturnType<typeof useAccountBlockedScreenData>,
) {
  useDarkFirst();
  return { supportHref: `mailto:${data.supportEmail}` };
}
