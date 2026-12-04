import { EmptyState } from "@/shared/ui/EmptyState";
import { ErrorState } from "@/shared/ui/ErrorState";
import { Heading } from "@/shared/ui/typography";
import { AdminFrame } from "./AdminFrame";
import { BlockUserDialog } from "./BlockUserDialog";
import { UserPanel } from "./UserPanel";
import { UsersFilterBar } from "./UsersFilterBar";
import { UsersSkeleton } from "./UsersSkeleton";
import { UsersTable } from "./UsersTable";
import { useUsersScreen } from "./useUsersScreen";
import { useUsersScreenData } from "./useUsersScreenData";

/**
 * Users (/admin/users, E6-3): find a user, see what they did, block or
 * unblock them.
 */
export default function UsersScreen() {
  const data = useUsersScreenData();
  const ui = useUsersScreen(data);
  return (
    <AdminFrame account={data.account} onLogOut={ui.onLogOut}>
      <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 sm:px-8 sm:py-6">
        <Heading level={2} as="h1">
          Users
        </Heading>
        <UsersFilterBar
          query={ui.query}
          filter={ui.filter}
          filters={ui.filters}
          onQueryChange={ui.onQueryChange}
          onQueryClear={ui.onQueryClear}
          onFilterChange={ui.onFilterChange}
        />
        {ui.status === "loading" ? (
          <UsersSkeleton />
        ) : ui.status === "error" ? (
          <ErrorState title="Couldn't load users" onRetry={ui.onRetry} />
        ) : ui.isEmpty ? (
          <EmptyState title={ui.emptyTitle} />
        ) : (
          <UsersTable users={ui.users} />
        )}
      </main>
      {ui.open && (
        <>
          <UserPanel
            key={ui.open.id}
            user={ui.open}
            onClose={ui.onClose}
            onBlockAction={ui.onBlockAction}
            onDismiss={ui.onDismiss}
          />
          <BlockUserDialog user={ui.open} {...ui.blockDialog} />
        </>
      )}
    </AdminFrame>
  );
}
