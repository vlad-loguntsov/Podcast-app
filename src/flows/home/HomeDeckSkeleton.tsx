import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading deck (PD-27): the centre card and its two neighbours as skeletons
 * in their arc positions, so the first screen keeps its shape while loading.
 */
export function HomeDeckSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="relative h-[370px]">
      <Skeleton className="absolute top-0 left-[calc(50%-131px)] h-[344px] w-[262px] origin-bottom translate-x-[-58px] translate-y-[-19px] scale-[.86] -rotate-[6deg] rounded-xl" />
      <Skeleton className="absolute top-0 left-[calc(50%-131px)] h-[344px] w-[262px] origin-bottom translate-x-[58px] translate-y-[-19px] scale-[.86] rotate-[6deg] rounded-xl" />
      <div className="absolute top-0 left-[calc(50%-131px)] flex h-[344px] w-[262px] flex-col gap-3 rounded-xl bg-card p-2.5">
        <Skeleton className="aspect-square w-full rounded-sm" />
        <Skeleton className="mx-2 h-5 w-3/5" />
        <Skeleton className="mx-2 h-4 w-4/5" />
      </div>
    </div>
  );
}
