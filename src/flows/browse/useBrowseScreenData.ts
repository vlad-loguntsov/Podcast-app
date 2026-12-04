import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { browsePage } from "@/flows/_mocks/browse";
import { searchCatalog, searchPage } from "@/flows/_mocks/browseSearch";

/**
 * Browse tab data: the PD-24 blocks and, for search in place (T-034), recent
 * searches, the preview state's starting query and `match(query)`, the mock
 * matcher (nicknames, abbreviations, cities). Both are shaped by the preview
 * state: Browse states on `/browse`, search states on `/browse/search`. A
 * developer swaps `match` for the real search keyed by the typed text.
 */
export function useBrowseScreenData() {
  const variant = usePreviewVariant();
  return useMemo(
    () => ({
      ...browsePage(variant),
      search: { ...searchPage(variant), match: searchCatalog },
    }),
    [variant],
  );
}
