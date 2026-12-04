import { CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { LibraryPinnedRowProps } from "./LibraryPinnedRow.types";

/**
 * Pinned Library row (PD-25 updates): a neutral list row, small muted icon,
 * label, one summary line and a chevron. No tile, no divider.
 */
export function LibraryPinnedRow({
  icon: RowIcon,
  label,
  summary,
  to,
}: LibraryPinnedRowProps) {
  return (
    <Item asChild variant="tile" className="gap-3.5 py-2.5">
      <Link to={to}>
        <ItemMedia className="size-6 text-subtle-foreground group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center">
          <RowIcon weight="fill" className="size-5" />
        </ItemMedia>
        <ItemContent className="min-w-0 gap-0.5">
          <RowTitle className="truncate" tone="utility">
            {label}
          </RowTitle>
          <Text
            as="p"
            variant="small"
            data-slot="item-description"
            className="line-clamp-1 text-subtle-foreground"
          >
            {summary}
          </Text>
        </ItemContent>
        <ItemActions>
          <CaretRightIcon
            weight="bold"
            className="size-4 text-subtle-foreground"
          />
        </ItemActions>
      </Link>
    </Item>
  );
}
