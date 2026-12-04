import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UsersTableProps } from "./UsersTable.types";
import { UsersTableRow } from "./UsersTableRow";

/**
 * The users list. Joined, the email column (it moves under the name) and Last
 * active give way when there is no room
 * (a narrow window, or a user open next to the list).
 */
export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="@container">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="hidden @2xl:table-cell">Email</TableHead>
            <TableHead className="hidden @5xl:table-cell">ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden @lg:table-cell">Last active</TableHead>
            <TableHead className="hidden @3xl:table-cell">Joined</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <UsersTableRow key={user.id} user={user} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
