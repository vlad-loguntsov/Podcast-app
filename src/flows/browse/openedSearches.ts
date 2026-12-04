import type { RecentSearchRow } from "./RecentSearches.types";
import type { SearchResultItem } from "./SearchResultRow.types";

/**
 * Results the fan opened from search, newest first (PO 2026-12-03: opening a
 * result adds it to Recent searches). Simulated for the prototype in
 * sessionStorage so the list survives leaving Browse for the opened page; a
 * developer replaces this with the real search history.
 */
const STORAGE_KEY = "browse.openedSearches";
const LIMIT = 8;

/** A saved entry: a Recent searches row without its actions. */
export type OpenedSearch = Omit<RecentSearchRow, "onSelect" | "onRemove">;

/** True for a saved entry of the current shape (older or broken ones are dropped). */
function isOpenedSearch(value: unknown): value is OpenedSearch {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === "string" &&
    typeof entry.query === "string" &&
    typeof entry.label === "string" &&
    typeof entry.monogram === "string" &&
    typeof entry.kind === "string" &&
    (entry.image === undefined || typeof entry.image === "string")
  );
}

export function readOpenedSearches(): OpenedSearch[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const saved: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(saved) ? saved.filter(isOpenedSearch) : [];
  } catch {
    return [];
  }
}

export function rememberOpenedSearch(item: SearchResultItem) {
  const entry: OpenedSearch = {
    id: item.id,
    query: item.title,
    label: item.label,
    image: item.image,
    monogram: item.monogram,
    kind: item.kind,
  };
  const next = [
    entry,
    ...readOpenedSearches().filter((saved) => saved.id !== entry.id),
  ].slice(0, LIMIT);
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: the prototype simply doesn't remember.
  }
}
