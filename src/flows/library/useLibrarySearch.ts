import { useState, type ChangeEvent } from "react";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import type { FollowRowProps } from "./FollowRow.types";
import type { useLibraryScreenData } from "./useLibraryScreenData";

type LibraryData = ReturnType<typeof useLibraryScreenData>;

const matches = (query: string, ...fields: string[]) =>
  fields.some((field) => field.toLowerCase().includes(query));

/**
 * Library search: the search icon opens the field in the header, Cancel
 * closes it and clears the text. While there is text, the page shows only
 * matches from the fan's own library: follows (name, team or league),
 * Continue listening and History (episode title, show). Resets with the
 * preview state.
 */
export function useLibrarySearch(
  data: LibraryData,
  followRows: FollowRowProps[],
  play: (id: string, episode: MiniPlayerEpisode, progress?: number) => void,
  isPlaying?: (id: string) => boolean,
) {
  const fresh = { key: data.key, open: false, query: "" };
  const [state, setState] = useState(fresh);
  const [focused, setFocused] = useState(false);
  const current = state.key === data.key ? state : fresh;
  const episodes = useEpisodeActions(
    [...data.continueEpisodes, ...data.historyEpisodes],
    play,
    isPlaying,
  );

  const query = current.query.trim().toLowerCase();
  const episodeMatch = (entry: LibraryData["continueEpisodes"][number]) =>
    matches(query, entry.row.title, entry.row.showName, entry.row.tag.name);
  const results = {
    follows: followRows.filter((row) => matches(query, row.name, row.meta)),
    continueRows: data.continueEpisodes
      .filter(episodeMatch)
      .map(episodes.rowProps),
    historyRows: data.historyEpisodes
      .filter(episodeMatch)
      .map(episodes.rowProps),
  };
  const total =
    results.follows.length +
    results.continueRows.length +
    results.historyRows.length;

  return {
    open: current.open,
    /** The field has focus: the tab bar and mini-player are hidden (D6). */
    focused: current.open && focused,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    query: current.query,
    /** Text typed: the page shows results instead of the library. */
    active: current.open && query.length > 0,
    results,
    noResults: total === 0,
    noResultsTitle: `No results for “${current.query.trim()}” in your library`,
    onOpen: () => {
      setFocused(true);
      setState({ ...current, open: true });
    },
    onCancel: () => setState({ ...current, open: false, query: "" }),
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      // Results start at the top of the page, not where the library was scrolled to.
      if (!query) window.scrollTo({ top: 0 });
      setState({ ...current, query: event.target.value });
    },
    onClear: () => setState({ ...current, query: "" }),
    episodeSheet: episodes.sheet,
  };
}
