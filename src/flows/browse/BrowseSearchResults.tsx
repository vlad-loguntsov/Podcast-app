import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Heading, Text } from "@/shared/ui/typography";
import { RecentSearches } from "./RecentSearches";
import { SearchFilters } from "./SearchFilters";
import { SearchResultRow } from "./SearchResultRow";
import { TopResultCard } from "./TopResultCard";
import type { BrowseSearchResultsProps } from "./BrowseSearchResults.types";

/**
 * What Browse shows in search mode (PD-23, T-034), in the page's own scroll:
 * recent searches on an empty field, then the one ranked list with filter
 * chips, the Top result and, for a city, its teams. A drag closes the
 * keyboard.
 */
export function BrowseSearchResults({
  view,
  recent,
  onClearRecent,
  noResultsTitle,
  chips,
  top,
  cityTeams,
  rows,
  filteredEmpty,
  onDrag,
}: BrowseSearchResultsProps) {
  return (
    <div onTouchMove={onDrag} className="flex flex-1 flex-col pt-2 pb-6">
      {view === "recent" && (
        <RecentSearches rows={recent} onClearAll={onClearRecent} />
      )}
      {view === "empty-recent" && (
        <EmptyState
          icon={MagnifyingGlassIcon}
          title="Find teams, shows and hosts"
          description="Try a nickname, a city or a show"
        />
      )}
      {view === "no-results" && (
        <EmptyState
          icon={MagnifyingGlassIcon}
          title={noResultsTitle}
          description="Check the spelling or try a team, city or show"
        />
      )}
      {view === "results" && (
        <div className="flex flex-col gap-6">
          <SearchFilters chips={chips} />
          {top && <TopResultCard {...top} />}
          {cityTeams && (
            <section aria-label={cityTeams.title}>
              <Heading level={3} as="h2" className="text-content-foreground">
                {cityTeams.title}
              </Heading>
              <div className="mt-1 flex flex-col">
                {cityTeams.items.map((item) => (
                  <SearchResultRow key={item.id} {...item} />
                ))}
              </div>
            </section>
          )}
          {rows.length > 0 && (
            <section aria-label="Results" className="-mt-2 flex flex-col">
              {rows.map((item) => (
                <SearchResultRow key={`${item.kind}-${item.id}`} {...item} />
              ))}
            </section>
          )}
          {filteredEmpty && (
            <Text variant="muted" className="py-6 text-center">
              Nothing here for this search. Try All.
            </Text>
          )}
        </div>
      )}
    </div>
  );
}
