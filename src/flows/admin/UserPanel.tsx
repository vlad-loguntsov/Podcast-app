import { XIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { UserActivity } from "./UserActivity";
import { UserFacts } from "./UserFacts";
import { UserNotice } from "./UserNotice";
import type { UserPanelProps } from "./UserPanel.types";
import { UserPicture } from "./UserPicture";
import { useUserPanel } from "./useUserPanel";

/**
 * The open user. On a wide window it stands next to the list, so the next
 * user is one click away; on a narrow one it lies over the list.
 */
export function UserPanel({
  user,
  onClose,
  onBlockAction,
  onDismiss,
}: UserPanelProps) {
  const ui = useUserPanel(user);
  return (
    <aside
      aria-label={user.name}
      className="sticky top-(--devbar-height) flex h-[calc(100dvh-var(--devbar-height))] w-[520px] shrink-0 flex-col gap-6 overflow-y-auto border-l bg-background p-6 max-xl:fixed max-xl:right-0 max-xl:bottom-0 max-xl:z-30 max-xl:w-full max-xl:max-w-[520px] max-xl:animate-in max-xl:shadow-2xl max-xl:slide-in-from-right"
    >
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <UserPicture
            src={user.avatar}
            monogram={user.initials}
            caption={user.name}
          />
          <div className="min-w-0 flex-1">
            <Heading level={3} as="h2" className="truncate">
              {user.name}
            </Heading>
            <Text variant="muted" className="truncate">
              {user.email}
            </Text>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close"
            className="self-start"
            onClick={onClose}
          >
            <XIcon weight="bold" />
          </Button>
        </div>
        {ui.showNotice && (
          <UserNotice
            status={user.status}
            block={user.block}
            violations={ui.violations}
          />
        )}
        <div className="flex gap-2 max-lg:*:flex-1">
          <Button variant="secondary" size="cta" onClick={onBlockAction}>
            {user.blockLabel}
          </Button>
          {user.canDismiss && (
            <Button variant="ghost" size="cta" onClick={onDismiss}>
              Mark as reviewed
            </Button>
          )}
        </div>
      </header>
      <UserFacts uid={user.uid} facts={user.facts} onCopyId={ui.onCopyId} />
      <UserActivity
        sectionRef={ui.activityRef}
        filter={ui.filter}
        filters={ui.filters}
        onFilterChange={ui.onFilterChange}
        days={ui.days}
      />
    </aside>
  );
}
