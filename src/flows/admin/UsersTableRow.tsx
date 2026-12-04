import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import { UserStatusLabel } from "./UserStatusLabel";
import type { UserRow } from "./adminUser";

/** One user: the whole row opens them. */
export function UsersTableRow({ user }: { user: UserRow }) {
  return (
    <TableRow
      data-state={user.isOpen ? "selected" : undefined}
      className="relative"
    >
      <TableCell className="w-full max-w-0 @2xl:w-1/3">
        <Button
          variant="plain"
          size="overlay"
          aria-label={user.openLabel}
          aria-pressed={user.isOpen}
          onClick={user.onOpen}
        />
        <div className="flex items-center gap-3">
          <EntityThumb
            kind="person"
            src={user.avatar}
            monogram={user.initials}
            size="sm"
          />
          <div className="min-w-0">
            <RowTitle className="truncate">{user.name}</RowTitle>
            <Text variant="small" className="truncate @2xl:hidden">
              {user.email}
            </Text>
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden @2xl:table-cell">
        <Text variant="muted">{user.email}</Text>
      </TableCell>
      <TableCell className="hidden @5xl:table-cell">
        <Text variant="muted">{user.uid}</Text>
      </TableCell>
      <TableCell>
        <UserStatusLabel status={user.status} />
      </TableCell>
      <TableCell className="hidden @lg:table-cell">
        <Text variant="muted">{user.lastActive}</Text>
      </TableCell>
      <TableCell className="hidden @3xl:table-cell">
        <Text variant="muted">{user.joined}</Text>
      </TableCell>
    </TableRow>
  );
}
