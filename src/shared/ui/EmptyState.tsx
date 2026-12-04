import type { Icon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

/**
 * Empty state (PD-27). Screens where the user has to add something pass an
 * icon and an action; other empty states are text only.
 */
export function EmptyState({
  icon: StateIcon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon?: Icon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Empty className="py-10">
      <EmptyHeader>
        {StateIcon && (
          <EmptyMedia variant="circle">
            <StateIcon weight="fill" />
          </EmptyMedia>
        )}
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {actionLabel && (
        <EmptyContent>
          <Button size="lg" className="h-11 px-5" onClick={onAction}>
            {actionLabel}
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
