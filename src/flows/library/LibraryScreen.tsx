import {
  ClockCounterClockwiseIcon,
  HeartIcon,
  PlayCircleIcon,
  QueueIcon,
} from "@phosphor-icons/react";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { Text } from "@/shared/ui/typography";
import { FollowActionsSheet } from "./FollowActionsSheet";
import { FollowingHeader } from "./FollowingHeader";
import { FollowRow } from "./FollowRow";
import { LibraryHeader } from "./LibraryHeader";
import { LibraryPinnedRow } from "./LibraryPinnedRow";
import { LibrarySearchResults } from "./LibrarySearchResults";
import { LibrarySkeleton } from "./LibrarySkeleton";
import { useLibraryScreen } from "./useLibraryScreen";
import { useLibraryScreenData } from "./useLibraryScreenData";

/**
 * Library tab (/library, PD-25): header with library search (results replace
 * the page while there is text), pinned rows (Continue listening, Queue,
 * History), then Following with its sort and chips, then the follows.
 */
export default function LibraryScreen() {
  const data = useLibraryScreenData();
  const ui = useLibraryScreen(data);
  return (
    <AppScreen
      tab="library"
      chromeHidden={ui.search.focused}
      miniPlayer={
        ui.search.focused ? undefined : (
          <MiniPlayer
            episode={ui.mini.episode}
            playing={ui.mini.playing}
            progress={ui.mini.progress}
            onToggle={ui.mini.onToggle}
          />
        )
      }
    >
      <LibraryHeader
        canSearch={ui.status === "ready"}
        searching={ui.search.open}
        query={ui.search.query}
        onQueryChange={ui.search.onChange}
        onClear={ui.search.onClear}
        onSearchFocus={ui.search.onFocus}
        onSearchBlur={ui.search.onBlur}
        onOpenSearch={ui.search.onOpen}
        onCancel={ui.search.onCancel}
      />

      {ui.status === "loading" && <LibrarySkeleton />}
      {ui.status === "ready" && ui.search.active && (
        <LibrarySearchResults
          follows={ui.search.results.follows}
          continueRows={ui.search.results.continueRows}
          historyRows={ui.search.results.historyRows}
          noResults={ui.search.noResults}
          noResultsTitle={ui.search.noResultsTitle}
        />
      )}
      {ui.status === "error" && (
        <div className="px-4 pt-10">
          <ErrorState title="Couldn't load your library" onRetry={ui.retry} />
        </div>
      )}
      {ui.status === "ready" && !ui.search.active && (
        <>
          <nav aria-label="Your listening" className="px-1.5 pt-3">
            <div className="flex flex-col">
              <LibraryPinnedRow
                icon={PlayCircleIcon}
                label="Continue listening"
                summary={ui.pinned.continueSummary}
                to="/library/continue"
              />
              <LibraryPinnedRow
                icon={QueueIcon}
                label="Queue"
                summary={ui.pinned.queueSummary}
                to="/player/queue"
              />
              <LibraryPinnedRow
                icon={ClockCounterClockwiseIcon}
                label="History"
                summary={ui.pinned.historySummary}
                to="/library/history"
              />
            </div>
          </nav>

          <section aria-label="Following" className="mt-6">
            <FollowingHeader
              sort={ui.header.sort}
              sortLabel={ui.header.sortLabel}
              onSortChange={ui.header.onSortChange}
              filter={ui.header.filter}
              onFilterChange={ui.header.onFilterChange}
              controls={ui.hasFollows}
            />
            {ui.hasFollows ? (
              <div role="list" className="mt-3 flex flex-col px-1.5">
                {ui.rows.map((row) => (
                  <FollowRow key={row.id} {...row} />
                ))}
                {ui.filterEmptyText && (
                  <Text variant="muted" className="px-2.5 py-6">
                    {ui.filterEmptyText}
                  </Text>
                )}
              </div>
            ) : (
              <div className="px-4">
                <EmptyState
                  icon={HeartIcon}
                  title="Follow teams and shows to see them here"
                  actionLabel="Browse"
                  onAction={ui.browse}
                />
              </div>
            )}
          </section>
        </>
      )}

      <EpisodeActionsSheet {...ui.search.episodeSheet} />
      <FollowActionsSheet {...ui.actions} />
      <UnfollowSheet {...ui.unfollow} />
    </AppScreen>
  );
}
