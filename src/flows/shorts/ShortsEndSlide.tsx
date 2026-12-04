import type { Icon } from "@phosphor-icons/react";
import { EmptyState } from "@/shared/ui/EmptyState";

/**
 * Full-height slide at the end of a feed (or instead of an empty one):
 * "You're all caught up" → Watch For you, no follows → Find teams,
 * end of For you → Start over. Snaps like a short. After a feed with shorts,
 * the last watched short stays behind a blurred glass overlay (`backdrop`),
 * so the end reads as "this feed is done", not as a new screen. The action
 * is the white primary button.
 */
export function ShortsEndSlide({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  backdrop,
}: {
  icon: Icon;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  /** Poster of the last short in the feed; none when the feed was empty. */
  backdrop?: string;
}) {
  return (
    <section
      aria-label={title}
      className="relative flex h-full w-full shrink-0 snap-start snap-always flex-col overflow-hidden bg-background"
    >
      {backdrop && (
        <div aria-hidden className="absolute inset-0 flex flex-col">
          <div className="relative min-h-0 flex-1">
            <img
              src={backdrop}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-x-0 -bottom-px h-40 edge-fade edge-fade-b" />
          </div>
          <div className="relative -mt-20 shrink-0 px-4 pb-[calc(var(--safe-bottom)+var(--tabbar-h)+0.5rem)]">
            <div className="h-38 glass-dark rounded-xl" />
          </div>
        </div>
      )}
      <div className="relative flex flex-1 items-center justify-center glass-dark px-6 pb-[calc(var(--safe-bottom)+var(--tabbar-h)+1.5rem)]">
        <EmptyState
          icon={icon}
          title={title}
          description={description}
          actionLabel={actionLabel}
          onAction={onAction}
        />
      </div>
    </section>
  );
}
