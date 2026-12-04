import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import type { ListRowProps } from "./ListRow.types";
import { RowTitle } from "./RowTitle";
import { Text } from "./typography";

/**
 * List row (D7, D27): picture, title, one meta line and an optional trailing
 * control, on Item variant `row` (the press highlight bleeds past the text
 * column). The whole row opens its `target`, a stretched Link or Button that
 * goes first; a press on `action` (Follow, ✕) does not light the row. Title
 * is RowTitle at the content level, meta is small text at the meta level,
 * the same as every row in the app.
 */
export function ListRow({
  title,
  meta,
  media,
  titleTone = "content",
  target,
  action,
  as = "div",
}: ListRowProps) {
  const Tag = as;
  return (
    <Item asChild variant="row" data-slot="list-row">
      <Tag>
        {target}
        {media && (
          <ItemMedia className="pointer-events-none gap-3">{media}</ItemMedia>
        )}
        <ItemContent className="pointer-events-none min-w-0 gap-0.5">
          <RowTitle className="truncate" tone={titleTone}>
            {title}
          </RowTitle>
          {meta && (
            <Text
              as="div"
              variant="small"
              className="truncate text-subtle-foreground"
            >
              {meta}
            </Text>
          )}
        </ItemContent>
        {action && (
          <ItemActions className="relative z-10 shrink-0">{action}</ItemActions>
        )}
      </Tag>
    </Item>
  );
}
