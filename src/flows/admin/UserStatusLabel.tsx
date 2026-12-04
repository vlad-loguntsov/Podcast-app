import { Text } from "@/shared/ui/typography";
import type { UserStatus } from "./adminUser";
import { userStatusDotClass, userStatusLabel } from "./userStatuses";

/** A dot and a word: only the two statuses that need attention have a colour. */
export function UserStatusLabel({ status }: { status: UserStatus }) {
  return (
    <Text as="div" variant="muted" className="flex items-center gap-2">
      <span
        aria-hidden
        className={`size-1.5 shrink-0 rounded-full ${userStatusDotClass[status]}`}
      />
      {userStatusLabel[status]}
    </Text>
  );
}
