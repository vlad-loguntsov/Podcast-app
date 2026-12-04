import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

/**
 * Loading (PD-27): a dark skeleton of the short in the same layout as a
 * loaded one (video area fading into dark at the island's top edge), a
 * spinner in the video area and the glass island at the bottom. The tab bar
 * stays.
 */
export function ShortsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading shorts"
      className="fixed inset-x-0 top-(--devbar-height) bottom-0 mx-auto flex w-full max-w-[430px] flex-col bg-background"
    >
      <div className="relative min-h-0 flex-1">
        <Skeleton variant="solid" className="absolute inset-0 rounded-none" />
        <div className="absolute inset-x-0 -bottom-px h-40 edge-fade edge-fade-b" />
        <div className="absolute inset-0 grid place-items-center">
          <Spinner className="size-8 text-subtle-foreground" />
        </div>
      </div>
      <div className="relative -mt-20 shrink-0 px-4 pb-[calc(var(--safe-bottom)+var(--tabbar-h)+0.5rem)]">
        <div className="flex flex-col gap-3 glass-dark rounded-xl p-4">
          <Skeleton className="h-4 w-2/3" />
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-9 rounded-full" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
