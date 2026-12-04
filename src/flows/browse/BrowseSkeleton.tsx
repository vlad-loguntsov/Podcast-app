import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading state of Browse (PD-27): skeletons in the shapes of the first
 * blocks (banner, square tiles, ranked rows), so the page does not jump when
 * it loads.
 */
export function BrowseSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col">
      <Skeleton className="aspect-[16/10] w-full rounded-xl" />
      <Skeleton className="mt-8 h-6 w-2/5" />
      <div className="mt-3 flex gap-2.5 overflow-hidden">
        <Skeleton className="size-[124px] shrink-0 rounded-xl" />
        <Skeleton className="size-[124px] shrink-0 rounded-xl" />
        <Skeleton className="size-[124px] shrink-0 rounded-xl" />
      </div>
      <Skeleton className="mt-8 h-6 w-1/2" />
      <div className="mt-3 flex items-center gap-3">
        <Skeleton className="size-12 rounded-sm" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-3.5 w-1/3" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Skeleton className="size-12 rounded-sm" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3.5 w-1/4" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Skeleton className="size-12 rounded-sm" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3.5 w-2/5" />
        </div>
      </div>
    </div>
  );
}
