import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CarouselItem } from "@/components/ui/carousel";
import { Rail } from "@/shared/ui/Rail";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { RowTitle } from "@/shared/ui/RowTitle";
import type { BrowseTileData } from "./TileRail.types";
import { tileToneClass } from "./tileTone";

/**
 * "Leagues and more" (PD-23, PD-24): small square tiles in their colour, the
 * name top-left, a live badge under it and tilted artwork in the corner
 * (the genre-tile pattern of music apps). Followed leagues and cities first.
 */
export function TileRail({ tiles }: { tiles: BrowseTileData[] }) {
  return (
    <section>
      <SectionHeader title="Leagues and more" />
      <Rail
        label="Leagues and more"
        className="mt-3 [--rail-gap:--spacing(2.5)]"
      >
        {tiles.map((tile) => (
          <CarouselItem key={`${tile.kind}-${tile.id}`} variant="rail">
            <Card
              asChild
              variant="pressable"
              className="size-[124px] items-start gap-1.5 p-3"
            >
              <Link to={tile.to}>
                <span
                  className={`absolute inset-0 -z-10 ${tileToneClass[tile.tone]}`}
                />
                <span className="absolute inset-0 -z-10 bg-background/20" />
                {tile.image && (
                  <img
                    src={tile.image}
                    alt=""
                    className="absolute -right-3 -bottom-3 -z-10 size-[68px] rotate-[24deg] rounded-sm object-cover shadow-thumb"
                  />
                )}
                {tile.icon && (
                  <tile.icon
                    weight="fill"
                    className="absolute -right-2 -bottom-2 -z-10 size-16 rotate-[18deg] text-foreground/35"
                  />
                )}
                <RowTitle as="span" tone="focus" className="line-clamp-2">
                  {tile.name}
                </RowTitle>
                {tile.badge && (
                  <Badge variant="glass-dark" className="mt-auto">
                    <span className="size-1.5 rounded-full bg-foreground" />
                    {tile.badge}
                  </Badge>
                )}
              </Link>
            </Card>
          </CarouselItem>
        ))}
      </Rail>
    </section>
  );
}
