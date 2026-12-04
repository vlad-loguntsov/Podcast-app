import { CarouselItem } from "@/components/ui/carousel";
import { NewsCard } from "@/shared/ui/NewsCard";
import type { NewsItemProps } from "@/shared/ui/NewsCard.types";
import { Rail } from "@/shared/ui/Rail";

/**
 * The news slider at the top of a feed group (T-027): text news as cards side
 * by side, swiped sideways, running to the screen edges. Each card is 80% of
 * the width so the next one peeks in and says "there is more". All cards in
 * the row take the height of the tallest. A card opens /news/:id; its ⋯ or
 * a long press opens the news actions sheet (PO 2026-12-03).
 */
export function HomeNewsSlider({
  news,
  label,
}: {
  news: NewsItemProps[];
  label: string;
}) {
  return (
    <Rail label={label}>
      {news.map((item) => (
        <CarouselItem
          key={item.id}
          variant="rail"
          className="basis-[calc(80%-0.8rem)]"
        >
          <NewsCard {...item} />
        </CarouselItem>
      ))}
    </Rail>
  );
}
