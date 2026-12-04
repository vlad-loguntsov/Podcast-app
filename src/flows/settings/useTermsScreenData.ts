import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { legalDocuments, legalMocks } from "@/flows/_mocks/legal";
import { settingsNowPlaying } from "@/flows/_mocks/settings";

/** The Terms of Service document (E5-2, E1-5), the same one as at /legal/terms. */
export function useTermsScreenData() {
  const variant = usePreviewVariant();
  const mock =
    legalMocks[variant as keyof typeof legalMocks] ?? legalMocks.default;
  return {
    status: mock.status,
    document: legalDocuments.terms,
    nowPlaying: settingsNowPlaying,
  };
}
