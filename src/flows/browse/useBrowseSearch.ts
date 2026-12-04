import { useState, type ChangeEvent } from "react";
import { readOpenedSearches, rememberOpenedSearch } from "./openedSearches";
import type { RecentSearchRow } from "./RecentSearches.types";
import type { SearchKind, SearchResultItem } from "./SearchResultRow.types";
import type { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import type { useBrowseScreenData } from "./useBrowseScreenData";

type BrowseData = ReturnType<typeof useBrowseScreenData>;
type SearchData = BrowseData["search"];
type Playback = ReturnType<typeof useMiniPlayback>;
type Filter = "all" | Exclude<SearchKind, "city">;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "team", label: "Teams" },
  { id: "show", label: "Shows" },
  { id: "episode", label: "Episodes" },
  { id: "host", label: "Hosts" },
];

/**
 * Browse search (PD-23), run in place on the Browse page (T-034): the typed
 * text, filter chips, recent searches (repeat, remove, clear) and Play on the
 * Top result. Everything resets when the preview state changes (`key`) and
 * when the fan cancels search (`reset`). Opening a result adds it to the top
 * of Recent searches (PO 2026-12-03; simulated in openedSearches.ts).
 */
export function useBrowseSearch(data: SearchData, playback: Playback) {
  const fresh = {
    key: data.key,
    query: data.initialQuery,
    filter: "all" as Filter,
    removed: [] as string[],
  };
  const [state, setState] = useState(fresh);
  const [opened] = useState(readOpenedSearches);
  const current = state.key === data.key ? state : fresh;
  const update = (next: Partial<typeof fresh>) =>
    setState({ ...current, ...next });

  const query = current.query.trim();
  const results = data.match(query);
  const top = current.filter === "all" ? results.top : undefined;
  const cityTeams = top ? results.cityTeams : undefined;
  const shownElsewhere = new Set([
    top?.id,
    ...(cityTeams?.items.map((item) => item.id) ?? []),
  ]);
  const withOpen = (item: SearchResultItem): SearchResultItem => ({
    ...item,
    onOpen: () => rememberOpenedSearch(item),
  });
  const rows: SearchResultItem[] = results.items
    .filter((item) =>
      current.filter === "all"
        ? !shownElsewhere.has(item.id)
        : item.kind === current.filter,
    )
    .map(withOpen);

  const savedRecent = [
    ...opened,
    ...data.recent.filter(
      (item) => !opened.some((saved) => saved.id === item.id),
    ),
  ];
  const recent: RecentSearchRow[] = savedRecent
    .filter((item) => !current.removed.includes(item.id))
    .map((item) => ({
      ...item,
      onSelect: () => update({ query: item.query, filter: "all" }),
      onRemove: () => update({ removed: [...current.removed, item.id] }),
    }));

  const view: "recent" | "empty-recent" | "no-results" | "results" = !query
    ? recent.length > 0
      ? "recent"
      : "empty-recent"
    : results.items.length === 0
      ? "no-results"
      : "results";

  const topPlay = top?.play;
  return {
    view,
    query: current.query,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      update({ query: event.target.value }),
    onClear: () => update({ query: "", filter: "all" }),
    /** Cancel: an empty field and All next time (removed recents stay removed). */
    reset: () => update({ query: "", filter: "all" }),
    recent,
    onClearRecent: () =>
      update({ removed: savedRecent.map((item) => item.id) }),
    chips: filters.map((filter) => ({
      ...filter,
      active: current.filter === filter.id,
      onSelect: () => update({ filter: filter.id }),
    })),
    top: top
      ? {
          ...withOpen(top),
          canPlay: Boolean(topPlay),
          playing: topPlay ? playback.isPlaying(topPlay.id) : false,
          onPlay: () => {
            if (topPlay) playback.play(topPlay.id, topPlay.mini);
          },
        }
      : undefined,
    cityTeams: cityTeams
      ? { ...cityTeams, items: cityTeams.items.map(withOpen) }
      : undefined,
    rows,
    filteredEmpty: rows.length === 0 && !top,
    noResultsTitle: `No results for “${query}”`,
  };
}
