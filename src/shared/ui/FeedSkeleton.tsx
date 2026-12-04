import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading state for feeds and lists (PD-27): skeletons shaped like the shared
 * rows, optionally led by a 16:9 news card.
 */
export function FeedSkeleton({ withCard }: { withCard?: boolean }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col">
      {withCard && (
        <div className="mb-2.5 overflow-hidden rounded-xl bg-fill-soft">
          <Skeleton className="aspect-video w-full rounded-none" />
          <div className="flex flex-col gap-2 p-3.5">
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-4 w-2/5" />
          </div>
        </div>
      )}
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
      </div>
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 rounded-sm" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3.5 w-2/5" />
        </div>
      </div>
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
      </div>
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3.5 w-1/3" />
        </div>
      </div>
    </div>
  );
}
