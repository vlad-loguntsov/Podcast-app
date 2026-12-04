import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { Heading } from "@/shared/ui/typography";
import { FollowRow } from "./FollowRow";
import type { LibrarySearchResultsProps } from "./LibrarySearchResults.types";

/**
 * Library search results, grouped by where they live: Following, Continue
 * listening, History (the order of the page itself). Empty groups are left
 * out; no match at all shows the search empty state (icon + text, PD-27).
 */
export function LibrarySearchResults({
  follows,
  continueRows,
  historyRows,
  noResults,
  noResultsTitle,
}: LibrarySearchResultsProps) {
  if (noResults) {
    return (
      <div className="px-4 pt-6">
        <EmptyState
          icon={MagnifyingGlassIcon}
          title={noResultsTitle}
          description="Search looks through your follows, Continue listening and History"
        />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-6 pt-3">
      {follows.length > 0 && (
        <section aria-label="Following">
          <Heading level={4} as="h2" className="px-4 text-muted-foreground">
            Following
          </Heading>
          <div role="list" className="mt-1 flex flex-col px-1.5">
            {follows.map((row) => (
              <FollowRow key={row.id} {...row} />
            ))}
          </div>
        </section>
      )}
      {continueRows.length > 0 && (
        <section aria-label="Continue listening" className="px-4">
          <Heading level={4} as="h2" className="text-muted-foreground">
            Continue listening
          </Heading>
          <div className="flex flex-col">
            {continueRows.map((row) => (
              <EpisodeRow key={row.id} {...row} />
            ))}
          </div>
        </section>
      )}
      {historyRows.length > 0 && (
        <section aria-label="History" className="px-4">
          <Heading level={4} as="h2" className="text-muted-foreground">
            History
          </Heading>
          <div className="flex flex-col">
            {historyRows.map((row) => (
              <EpisodeRow key={row.id} {...row} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
