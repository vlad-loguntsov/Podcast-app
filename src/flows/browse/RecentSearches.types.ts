import type { SearchKind } from "./SearchResultRow.types";

export type RecentSearchRow = {
  id: string;
  query: string;
  /** "Team · Coastal Pro League" */
  label: string;
  image?: string;
  monogram: string;
  kind: SearchKind;
  /** Runs this search again. */
  onSelect: () => void;
  onRemove: () => void;
};

export type RecentSearchesProps = {
  rows: RecentSearchRow[];
  onClearAll: () => void;
};
