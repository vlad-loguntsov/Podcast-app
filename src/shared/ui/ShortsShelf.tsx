import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { CarouselItem } from "@/components/ui/carousel";
import { Rail } from "./Rail";
import { SectionHeader } from "./SectionHeader";
import { Text } from "./typography";
import type { ShortsShelfProps } from "./ShortsShelf.types";

/**
 * Shorts shelf (PD-19, PD-20): a horizontal row of vertical 9:16 previews
 * with the clip name, a "New" dot on unwatched shorts from the last 48 h, and
 * "See all". A preview opens the Shorts viewer at that short (/shorts/:id).
 * Renders nothing when the list is empty (no shorts in 7 days).
 */
export function ShortsShelf({
  shorts,
  title = "Shorts",
  seeAllTo,
}: ShortsShelfProps) {
  return shorts.length === 0 ? null : (
    <section>
      <SectionHeader title={title} linkLabel="See all" linkTo={seeAllTo} />
      <Rail label={title} className="mt-2 [--rail-gap:--spacing(2)]">
        {shorts.map((short) => (
          <CarouselItem key={short.id} variant="rail">
            <Card
              asChild
              size="sm"
              variant="pressable"
              className="aspect-[9/16] w-[104px]"
            >
              <Link
                to={`/shorts/${short.id}`}
                aria-label={
                  short.isNew ? `New short: ${short.title}` : short.title
                }
              >
                <img
                  src={short.poster}
                  alt=""
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <span className="absolute inset-x-0 -bottom-px -z-10 h-2/3 edge-fade edge-fade-b [--edge-fade-max:85%]" />
                {short.isNew && (
                  <span className="absolute top-2 left-2 size-2 rounded-full bg-foreground ring-2 ring-background/40" />
                )}
                <Text
                  as="span"
                  variant="small"
                  className="absolute inset-x-2 bottom-2 line-clamp-2 text-foreground"
                >
                  {short.title}
                </Text>
              </Link>
            </Card>
          </CarouselItem>
        ))}
      </Rail>
    </section>
  );
}
