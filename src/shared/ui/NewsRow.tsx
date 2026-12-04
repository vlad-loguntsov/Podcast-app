import { DotsThreeIcon, TextAlignLeftIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import type { NewsItemProps } from "./NewsCard.types";
import { RowTitle } from "./RowTitle";
import { MetaLine } from "./MetaLine";

/**
 * Text news row (PD-21, hi-fi .row2 with .ico): square text icon, headline
 * (2 lines), meta line = team tag + "News" + time at the right end. Opens
 * /news/:id; pressing shows a rounded highlight behind the row.
 * PO 2026-12-03: ⋯ at the right end, as on episode rows, opens the news
 * actions sheet; a long press on the row (`longPress`) opens the same sheet,
 * with the episode row's press feedback. Without `onMore` there is no ⋯.
 * Built on Item, variant `feed`.
 */
export function NewsRow({
  id,
  headline,
  tag,
  time,
  longPress,
  onMore,
}: NewsItemProps) {
  return (
    <Item
      {...longPress}
      variant="feed"
      className="touch-manipulation select-none [-webkit-touch-callout:none]"
    >
      <Link
        to={`/news/${id}`}
        aria-label={headline}
        draggable={false}
        className="absolute inset-0 [-webkit-touch-callout:none]"
      />
      <ItemMedia variant="tile" className="pointer-events-none size-10">
        <TextAlignLeftIcon weight="fill" />
      </ItemMedia>
      <ItemContent className="pointer-events-none min-w-0 gap-0">
        <RowTitle className="line-clamp-2">{headline}</RowTitle>
        <MetaLine tag={tag} source="News" time={time} className="mt-1.5" />
      </ItemContent>
      {onMore && (
        <ItemActions className="relative z-10">
          <Button
            variant="plain"
            size="icon"
            aria-label="News actions"
            onClick={onMore}
            className="text-subtle-foreground"
          >
            <DotsThreeIcon weight="bold" className="size-[18px]" />
          </Button>
        </ItemActions>
      )}
    </Item>
  );
}
