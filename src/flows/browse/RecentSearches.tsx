import { XIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Heading } from "@/shared/ui/typography";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { ListRow } from "@/shared/ui/ListRow";
import type { RecentSearchesProps } from "./RecentSearches.types";

/**
 * Recent searches (PD-23), shown while the field is empty: tap a row to run
 * it again, ✕ removes one, Clear removes all.
 */
export function RecentSearches({ rows, onClearAll }: RecentSearchesProps) {
  return (
    <section aria-label="Recent searches">
      <div className="flex items-center justify-between gap-3">
        <Heading level={3} as="h2" className="text-content-foreground">
          Recent searches
        </Heading>
        <Button
          variant="plain"
          size="sm"
          onClick={onClearAll}
          className="-mr-2 text-muted-foreground"
        >
          Clear
        </Button>
      </div>
      <ul className="mt-1 flex flex-col">
        {rows.map((row) => (
          <ListRow
            key={row.id}
            as="li"
            title={row.query}
            titleTone="utility"
            meta={row.label}
            media={
              <EntityThumb
                kind={row.kind}
                src={row.image}
                monogram={row.monogram}
              />
            }
            target={
              <Button
                variant="plain"
                aria-label={`Search for ${row.query}`}
                onClick={row.onSelect}
                size="overlay"
              />
            }
            action={
              <Button
                variant="plain"
                size="icon"
                aria-label={`Remove ${row.query} from recent searches`}
                onClick={row.onRemove}
                className="text-subtle-foreground"
              >
                <XIcon weight="bold" />
              </Button>
            }
          />
        ))}
      </ul>
    </section>
  );
}
