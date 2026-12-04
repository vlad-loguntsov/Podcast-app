import { ArrowDownIcon, ArrowUpIcon, QueueIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { ErrorState } from "@/shared/ui/ErrorState";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Text } from "@/shared/ui/typography";
import { PlayerFrame } from "./PlayerFrame";
import { QueueRow } from "./QueueRow";
import { useQueueScreen } from "./useQueueScreen";
import { useQueueScreenData } from "./useQueueScreenData";

/**
 * Queue (/player/queue, E3-7, PD-14): what is playing now in context.
 * History above (faded), the current item highlighted, what plays next below.
 * The sticky header owns the status-bar area (it pulls itself up over the
 * frame's --safe-top padding and pads it back), so there is no empty band
 * next to it and, when stuck, the title stays clear of the status bar.
 */
export default function QueueScreen() {
  const data = useQueueScreenData();
  const { currentRef, headerRef, ...queue } = useQueueScreen(data);
  return (
    <PlayerFrame>
      <div
        ref={headerRef}
        className="sticky top-(--devbar-height) isolate z-30 -mt-(--safe-top) pt-(--safe-top)"
      >
        <ProgressiveBlur />
        <ScreenHeader title="Queue" onBack={queue.leave} />
      </div>
      {queue.status === "loading" ? (
        <div className="flex flex-col gap-4 px-4 pt-2" aria-label="Loading">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      ) : queue.status === "error" ? (
        <div className="px-4 pt-10">
          <ErrorState title="Couldn't load the queue" onRetry={queue.retry} />
        </div>
      ) : queue.empty ? (
        <div className="flex flex-1 items-center px-4 pb-20">
          <EmptyState
            icon={QueueIcon}
            title="Nothing queued"
            description="Add episodes with Play next or Add to queue."
            actionLabel="Play your wave"
            onAction={queue.playWave}
          />
        </div>
      ) : (
        <div data-page-list className="flex flex-col px-2 pb-24">
          <Text variant="small" className="px-2.5 pb-3 text-subtle-foreground">
            {queue.subtitle}
          </Text>
          {queue.hasHistory && (
            <section aria-label="Played" className="flex flex-col">
              {queue.history.map((row) => (
                <QueueRow key={row.id} {...row} />
              ))}
            </section>
          )}
          {queue.current && (
            <section aria-label="Now playing" className="py-2">
              <QueueRow {...queue.current} rowRef={currentRef} />
            </section>
          )}
          {queue.hasUpcoming && (
            <section aria-label="Next" className="flex flex-col">
              <Text
                as="div"
                variant="small"
                className="px-2.5 pt-3 pb-1 text-muted-foreground"
              >
                Next
              </Text>
              {queue.upcoming.map((row) => (
                <QueueRow key={row.id} {...row} />
              ))}
            </section>
          )}
        </div>
      )}
      {queue.jumpVisible && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),1.5rem)] z-30 mx-auto flex w-full max-w-[430px] justify-center">
          <Button
            variant="float"
            onClick={queue.jumpToCurrent}
            className="pointer-events-auto h-10 animate-in gap-2 px-4 fade-in slide-in-from-bottom-2"
          >
            {queue.jumpUp ? (
              <ArrowUpIcon weight="bold" data-icon="inline-start" />
            ) : (
              <ArrowDownIcon weight="bold" data-icon="inline-start" />
            )}
            Jump to current
          </Button>
        </div>
      )}
      <EpisodeActionsSheet {...queue.actionsSheet} />
    </PlayerFrame>
  );
}
