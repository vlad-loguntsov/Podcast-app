import { WarningIcon } from "@phosphor-icons/react";
import { TableCell, TableRow } from "@/components/ui/table";
import { MetaTime } from "@/shared/ui/MetaTime";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { UserEventRow } from "./UserActivity.types";

export function UserActivityRow({ event }: { event: UserEventRow }) {
  return (
    <TableRow data-state={event.isFocused ? "selected" : undefined}>
      <TableCell>
        <div className="flex items-center gap-2.5 @md:w-44">
          {event.isFlagged ? (
            <WarningIcon
              weight="fill"
              aria-label="Flagged"
              className="size-4 shrink-0 text-chart-4"
            />
          ) : (
            <event.icon
              weight="fill"
              aria-hidden
              className="size-4 shrink-0 text-subtle-foreground"
            />
          )}
          <div>
            <RowTitle tone={event.tone}>{event.action}</RowTitle>
            <Text variant="small" className="whitespace-normal @md:hidden">
              {event.target}
            </Text>
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden w-full max-w-0 @md:table-cell">
        <Text variant="muted" className="truncate" title={event.target}>
          {event.target}
        </Text>
      </TableCell>
      <TableCell className="text-right text-subtle-foreground">
        <MetaTime>{event.time}</MetaTime>
      </TableCell>
    </TableRow>
  );
}
