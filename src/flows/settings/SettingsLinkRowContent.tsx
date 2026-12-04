import { CaretRightIcon } from "@phosphor-icons/react";
import {
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Text } from "@/shared/ui/typography";
import {
  actionsPlain,
  actionsWithDescription,
  contentPlain,
  contentWithDescription,
} from "./settingsLinkRowClasses";
import type { SettingsLinkRowContentProps } from "./SettingsLinkRowContent.types";

/** Inside of a settings row: icon tile, label, second line, value and chevron. */
export function SettingsLinkRowContent({
  icon: RowIcon,
  label,
  value,
  description,
  chevron,
}: SettingsLinkRowContentProps) {
  return (
    <>
      <ItemMedia variant="tile">
        <RowIcon weight="fill" />
      </ItemMedia>
      <ItemContent
        className={description ? contentWithDescription : contentPlain}
      >
        <ItemTitle className="text-muted-foreground">{label}</ItemTitle>
        {description && (
          <ItemDescription className="text-balance whitespace-normal text-subtle-foreground">
            {description}
          </ItemDescription>
        )}
      </ItemContent>
      {(value || chevron) && (
        <ItemActions
          className={description ? actionsWithDescription : actionsPlain}
        >
          {value && (
            <Text
              variant="muted"
              as="span"
              className="truncate text-subtle-foreground"
            >
              {value}
            </Text>
          )}
          {chevron && (
            <CaretRightIcon
              weight="bold"
              className="size-4 shrink-0 text-subtle-foreground"
            />
          )}
        </ItemActions>
      )}
    </>
  );
}
