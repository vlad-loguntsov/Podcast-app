import { Skeleton } from "@/components/ui/skeleton";
import { FeedSkeleton } from "@/shared/ui/FeedSkeleton";

/** Loading state of a tile page (PD-27): the coloured header block and rows. */
export function TileSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col">
      <div className="flex flex-col gap-3 px-4 pt-20 pb-6">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-9 w-3/5" />
        <Skeleton className="h-4 w-2/5" />
      </div>
      <div className="px-4">
        <Skeleton className="h-6 w-1/4" />
        <FeedSkeleton />
      </div>
    </div>
  );
}
