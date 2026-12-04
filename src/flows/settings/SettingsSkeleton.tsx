import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading state for Settings pages (PD-27): an optional profile block, then
 * grouped rows shaped like the real ones.
 */
export function SettingsSkeleton({ withProfile }: { withProfile?: boolean }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col gap-6">
      {withProfile && (
        <div className="flex items-center gap-4 px-2 py-2">
          <Skeleton className="size-16 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <Skeleton className="mx-4 h-3.5 w-24" />
        <Skeleton className="h-[156px] rounded-xl" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="mx-4 h-3.5 w-20" />
        <Skeleton className="h-[104px] rounded-xl" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="mx-4 h-3.5 w-16" />
        <Skeleton className="h-[156px] rounded-xl" />
      </div>
    </div>
  );
}
