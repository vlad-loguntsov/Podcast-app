import { ArrowsDownUpIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Heading } from "@/shared/ui/typography";
import type { FollowingHeaderProps } from "./FollowingHeader.types";

/**
 * "Following" heading with its controls (PD-25 updates): sort "Recent ⇅" at
 * the right of the heading row, chips All · Teams · Shows under it. Both act
 * on the follows only, which is why they sit here and not under the page title.
 */
export function FollowingHeader({
  sort,
  sortLabel,
  onSortChange,
  filter,
  onFilterChange,
  controls,
}: FollowingHeaderProps) {
  return (
    <div className="flex flex-col gap-3 px-4">
      <div className="flex h-9 items-center justify-between gap-3">
        <Heading level={3} as="h2" className="text-content-foreground">
          Following
        </Heading>
        {controls && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="plain"
                size="sm"
                aria-label={`Sort: ${sortLabel}`}
                className="-mr-2 h-9 gap-1.5 px-2.5 text-muted-foreground"
              >
                {sortLabel}
                <ArrowsDownUpIcon weight="bold" data-icon="inline-end" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              <DropdownMenuRadioGroup value={sort} onValueChange={onSortChange}>
                <DropdownMenuRadioItem value="recent" className="h-10">
                  Recent
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="az" className="h-10">
                  A–Z
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      {controls && (
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={onFilterChange}
          aria-label="Show follows"
          variant="chip"
          className="gap-2"
        >
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="team">Teams</ToggleGroupItem>
          <ToggleGroupItem value="show">Shows</ToggleGroupItem>
        </ToggleGroup>
      )}
    </div>
  );
}
