import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { SearchField } from "@/shared/ui/SearchField";
import { Heading } from "@/shared/ui/typography";
import type { LibraryHeaderProps } from "./LibraryHeader.types";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Library header: "Library" and a search button; search expands into the
 * shared SearchField in place, with Cancel at the right. The bar has no solid
 * fill: it sits on the shared ProgressiveBlur (strongest under the status
 * bar, clear at its lower edge), so the list slides softly under it with no
 * hard line (D19). Sticky under the DevBar (P6), reaching up under the
 * status bar (D17).
 */
export function LibraryHeader({
  canSearch,
  searching,
  query,
  onQueryChange,
  onClear,
  onSearchFocus,
  onSearchBlur,
  onOpenSearch,
  onCancel,
}: LibraryHeaderProps) {
  return (
    <header className="sticky top-(--devbar-height) isolate z-30 -mt-(--safe-top) pt-(--safe-top)">
      <ProgressiveBlur />
      {searching ? (
        <div className="flex h-14 items-center gap-2 px-4">
          <div className="flex-1" onFocus={onSearchFocus} onBlur={onSearchBlur}>
            <SearchField
              autoFocus
              value={query}
              onChange={onQueryChange}
              onClear={onClear}
              placeholder="Search your library"
            />
          </div>
          <Button
            variant="plain"
            onClick={onCancel}
            className="h-11 px-2 text-foreground"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="flex h-14 items-center gap-2 px-4">
          <Heading level={2} as="h1" className="min-w-0 flex-1 truncate">
            Library
          </Heading>
          {canSearch && (
            <TopBarButton
              aria-label="Search your library"
              onClick={onOpenSearch}
              className="-mr-2"
            >
              <MagnifyingGlassIcon weight="bold" />
            </TopBarButton>
          )}
        </div>
      )}
    </header>
  );
}
