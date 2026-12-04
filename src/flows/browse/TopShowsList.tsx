import { CaretDownIcon, CaretUpIcon, MinusIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { RowTitle } from "@/shared/ui/RowTitle";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { ListRow } from "@/shared/ui/ListRow";
import type { TopShowItem } from "./TopShowsList.types";

/**
 * Top shows this week (PD-24): a numbered chart with movement since last
 * week (▲ up, ▼ down, – same). Rows are clean and open the show page; no
 * inline actions (PD-23 extras).
 */
export function TopShowsList({ shows }: { shows: TopShowItem[] }) {
  return (
    <section aria-label="Top shows this week">
      <SectionHeader title="Top shows this week" />
      <ol className="mt-1 flex flex-col">
        {shows.map((show) => (
          <ListRow
            key={show.id}
            as="li"
            title={show.title}
            meta={show.meta}
            target={
              <Link
                to={`/shows/${show.id}`}
                aria-label={show.title}
                className="absolute inset-0"
              />
            }
            media={
              <>
                <span className="flex w-6 shrink-0 flex-col items-center">
                  <RowTitle as="span" tone="utility">
                    {show.rank}
                  </RowTitle>
                  {show.movement === "up" ? (
                    <CaretUpIcon
                      weight="fill"
                      aria-label="Up"
                      className="size-3 text-chart-5"
                    />
                  ) : show.movement === "down" ? (
                    <CaretDownIcon
                      weight="fill"
                      aria-label="Down"
                      className="size-3 text-chart-1"
                    />
                  ) : (
                    <MinusIcon
                      weight="bold"
                      aria-label="Same"
                      className="size-3 text-subtle-foreground"
                    />
                  )}
                </span>
                <EntityThumb
                  kind="show"
                  src={show.cover}
                  monogram={show.title}
                />
              </>
            }
          />
        ))}
      </ol>
    </section>
  );
}
