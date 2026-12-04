import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { legalDocuments, legalMocks } from "@/flows/_mocks/legal";
import { settingsNowPlaying } from "@/flows/_mocks/settings";

/** The Privacy Policy document (E5-2, E1-6), the same one as at /legal/privacy. */
export function usePrivacyScreenData() {
  const variant = usePreviewVariant();
  const mock =
    legalMocks[variant as keyof typeof legalMocks] ?? legalMocks.default;
  return {
    status: mock.status,
    document: legalDocuments.privacy,
    nowPlaying: settingsNowPlaying,
  };
}
