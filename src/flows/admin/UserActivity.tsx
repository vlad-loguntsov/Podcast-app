import { Fragment } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Heading, Text } from "@/shared/ui/typography";
import type { UserActivityProps } from "./UserActivity.types";
import { UserActivityRow } from "./UserActivityRow";

/**
 * What the user did, by day. The icon says what kind of event it is; events
 * behind a violation are marked, and the filters stay in view.
 */
export function UserActivity({
  sectionRef,
  filter,
  filters,
  onFilterChange,
  days,
}: UserActivityProps) {
  return (
    <section ref={sectionRef} className="@container flex flex-col">
      <div className="sticky -top-6 z-10 flex flex-col gap-3 border-t bg-background pt-6 pb-2">
        <Heading level={4} as="h3">
          Activity
        </Heading>
        <ToggleGroup
          type="single"
          variant="chip"
          aria-label="Show in activity"
          className="max-w-full flex-wrap"
          value={filter}
          onValueChange={onFilterChange}
        >
          {filters.map((item) => (
            <ToggleGroupItem key={item.value} value={item.value}>
              {item.label}
              {item.count && <span className="opacity-60">{item.count}</span>}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="-mx-2">
        <Table>
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Event</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {days.map((day) => (
              <Fragment key={day.label}>
                <TableRow>
                  <TableCell colSpan={3} className="pt-5">
                    <Text variant="small">{day.label}</Text>
                  </TableCell>
                </TableRow>
                {day.events.map((event, i) => (
                  <UserActivityRow key={i} event={event} />
                ))}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
