import { Button } from "@/components/ui/button";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { UserNoticeProps } from "./UserNotice.types";
import { UserPicture } from "./UserPicture";
import { UserStatusLabel } from "./UserStatusLabel";

/**
 * Why this user needs an admin: what the system noticed, with the picture
 * and the events behind it, and why they're blocked.
 */
export function UserNotice({ status, block, violations }: UserNoticeProps) {
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-fill-soft p-4">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between gap-4">
          <UserStatusLabel status={status} />
          {block && <Text variant="muted">{block.detail}</Text>}
        </div>
        {block && <Text className="whitespace-pre-line">{block.reason}</Text>}
      </div>
      {violations.map((violation) => (
        <div key={violation.id} className="flex items-center gap-3">
          {violation.picture && (
            <UserPicture src={violation.picture} caption={violation.detail} />
          )}
          <div className="min-w-0 flex-1">
            <RowTitle tone="focus">{violation.title}</RowTitle>
            <Text variant="small">{violation.detail}</Text>
          </div>
          <Button variant="secondary" size="sm" onClick={violation.onShow}>
            {violation.showLabel}
          </Button>
        </div>
      ))}
    </section>
  );
}
