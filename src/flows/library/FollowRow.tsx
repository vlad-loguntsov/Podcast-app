import { DotsThreeIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { FollowRowProps } from "./FollowRow.types";
import { EntityThumb } from "@/shared/ui/EntityThumb";

/**
 * One follow in Library (PD-25): round crest for a team, square cover for a
 * show, the name with its badge right after it ("3 new", "Playoffs"), a meta
 * line and ⋯. The row opens the team or show page; there is no swipe action.
 * A long press (`longPress`, PO 2026-12-03) opens the same sheet as ⋯, with
 * the press highlight while held and no text selection.
 */
export function FollowRow({
  kind,
  name,
  meta,
  image,
  monogram,
  badge,
  to,
  longPress,
  onMore,
}: FollowRowProps) {
  return (
    <Item
      {...longPress}
      role="listitem"
      variant="tile"
      className="select-none [-webkit-touch-callout:none]"
    >
      <Link
        to={to}
        aria-label={name}
        draggable={false}
        className="absolute inset-0 rounded-lg [-webkit-touch-callout:none]"
      />
      <ItemMedia className="pointer-events-none group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center">
        <EntityThumb kind={kind} src={image} monogram={monogram} />
      </ItemMedia>
      <ItemContent className="pointer-events-none min-w-0 gap-0.5">
        <div className="flex min-w-0 items-center gap-2">
          <RowTitle className="min-w-0 truncate">{name}</RowTitle>
          {badge && (
            <Badge variant={badge.tone === "new" ? "default" : "soft"}>
              {badge.label}
            </Badge>
          )}
        </div>
        <Text
          as="p"
          variant="small"
          data-slot="item-description"
          className="line-clamp-1 text-subtle-foreground"
        >
          {meta}
        </Text>
      </ItemContent>
      <ItemActions>
        <Button
          variant="plain"
          size="icon"
          aria-label={`Actions for ${name}`}
          onClick={onMore}
          className="relative z-10 size-10 text-subtle-foreground"
        >
          <DotsThreeIcon weight="bold" className="size-[18px]" />
        </Button>
      </ItemActions>
    </Item>
  );
}
