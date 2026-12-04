import { Skeleton } from "@/components/ui/skeleton";
import { FeedSkeleton } from "@/shared/ui/FeedSkeleton";

/**
 * Loading state of a content page (PD-27): skeletons in the page's own shape,
 * so the shape language (crest, square cover, round portrait, 16:9 image)
 * already tells the user where they are landing.
 */
export function ContentSkeleton({
  shape,
}: {
  shape: "team" | "show" | "host" | "news";
}) {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col">
      {shape === "team" && (
        <>
          <Skeleton className="-mt-(--safe-top) h-[calc(max(170px,calc(100dvh_-_640px))_+_120px)] w-full rounded-none" />
          <div className="relative -mt-10 flex items-end gap-3 px-4">
            <Skeleton variant="solid" className="size-16 rounded-full" />
            <div className="flex flex-1 flex-col gap-2 pb-1">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
          <Skeleton className="mx-4 mt-4 h-[76px] rounded-xl" />
        </>
      )}
      {shape === "show" && (
        <div className="flex flex-col items-center px-6 pt-[calc(var(--safe-top)+4.5rem)]">
          <Skeleton className="size-[220px] rounded-lg" />
          <Skeleton className="mt-5 h-7 w-3/5" />
          <Skeleton className="mt-2 h-4 w-2/5" />
          <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
            <Skeleton className="h-11 rounded-full" />
            <Skeleton className="h-11 rounded-full" />
          </div>
        </div>
      )}
      {shape === "host" && (
        <div className="flex flex-col items-center px-6 pt-[calc(var(--safe-top)+4.5rem)]">
          <Skeleton className="size-32 rounded-full" />
          <Skeleton className="mt-4 h-7 w-1/2" />
          <Skeleton className="mt-2 h-4 w-1/3" />
          <Skeleton className="mt-4 h-4 w-4/5" />
        </div>
      )}
      {shape === "news" && (
        <>
          <div className="px-2 pt-15">
            <Skeleton className="aspect-video w-full rounded-xl" />
          </div>
          <div className="flex flex-col gap-2.5 px-4 pt-4">
            <Skeleton className="h-7 w-11/12" />
            <Skeleton className="h-7 w-3/5" />
            <Skeleton className="mt-2 h-4 w-2/5" />
            <Skeleton className="mt-4 h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </>
      )}
      {shape !== "news" && (
        <div className="mt-6 px-4">
          <FeedSkeleton />
        </div>
      )}
    </div>
  );
}
