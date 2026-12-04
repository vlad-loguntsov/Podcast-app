import type { RecentSearchRow } from "./RecentSearches.types";
import type { SearchResultItem } from "./SearchResultRow.types";
import type { TopResultCardProps } from "./TopResultCard.types";

export type SearchFilterChip = {
  id: string;
  label: string;
  active: boolean;
  onSelect: () => void;
};

export type BrowseSearchResultsProps = {
  view: "recent" | "empty-recent" | "no-results" | "results";
  recent: RecentSearchRow[];
  onClearRecent: () => void;
  noResultsTitle: string;
  chips: SearchFilterChip[];
  top?: TopResultCardProps;
  /** When the top result is a city: its teams, right under it. */
  cityTeams?: { title: string; items: SearchResultItem[] };
  rows: SearchResultItem[];
  /** A filter chip with no matches. */
  filteredEmpty: boolean;
  /** A drag on the results: closes the keyboard. */
  onDrag: () => void;
};
