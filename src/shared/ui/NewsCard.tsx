import { DotsThreeIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NewsCover } from "./NewsCover";
import type { NewsItemProps } from "./NewsCard.types";
import { MetaLine } from "./MetaLine";
import { Heading } from "./typography";

/**
 * News card (PD-21, hi-fi .ncard): 16:9 image, headline, meta line = team
 * tag + "News" + time at the right end. A story without a photo gets a
 * generated cover (NewsCover: team colour, crest, category glyph). Fills the
 * height its parent gives it (cards in a slider line up), with the meta line
 * at the bottom. Opens /news/:id; shrinks slightly while pressed.
 * PO 2026-12-03: ⋯ sits in the picture's top-right corner on a glass circle
 * (32px, 40px tap area) and opens the news actions sheet; a long press on the
 * card (`longPress`) opens the same sheet. Without `onMore` there is no ⋯.
 */
export function NewsCard({
  id,
  headline,
  tag,
  time,
  image,
  cover,
  longPress,
  onMore,
}: NewsItemProps) {
  return (
    <Card
      asChild
      variant="pressable"
      className="h-full touch-manipulation select-none [-webkit-touch-callout:none]"
    >
      <article {...longPress}>
        <Link
          to={`/news/${id}`}
          aria-label={headline}
          draggable={false}
          className="absolute inset-0 [-webkit-touch-callout:none]"
        />
        {image ? (
          <img
            src={image}
            alt=""
            draggable={false}
            className="pointer-events-none aspect-video w-full object-cover"
          />
        ) : (
          <NewsCover tag={tag} {...cover} />
        )}
        {onMore && (
          <Button
            variant="plain"
            size="icon"
            aria-label="News actions"
            onClick={onMore}
            className="absolute top-1 right-1 z-10 size-10 p-0 text-foreground"
          >
            <span className="grid size-8 place-items-center rounded-full glass-dark">
              <DotsThreeIcon weight="bold" className="size-[18px]" />
            </span>
          </Button>
        )}
        <div className="pointer-events-none flex flex-1 flex-col px-3.5 pt-3 pb-3.5">
          <Heading
            level={3}
            as="h3"
            className="line-clamp-3 text-content-foreground"
          >
            {headline}
          </Heading>
          <MetaLine
            tag={tag}
            source="News"
            time={time}
            className="mt-auto pt-1.5"
          />
        </div>
      </article>
    </Card>
  );
}
