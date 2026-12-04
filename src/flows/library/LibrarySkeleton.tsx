import { Skeleton } from "@/components/ui/skeleton";

/** Library loading (PD-27): pinned rows, the Following heading and follow rows as skeletons. */
export function LibrarySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col px-4">
      {["w-40", "w-28", "w-24"].map((width) => (
        <div key={width} className="flex items-center gap-3.5 px-2.5 py-3">
          <Skeleton className="size-5 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="h-3.5 w-44" />
          </div>
        </div>
      ))}
      <Skeleton className="mt-6 h-6 w-28" />
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-8 w-12 rounded-full" />
        <Skeleton className="h-8 w-16 rounded-full" />
        <Skeleton className="h-8 w-16 rounded-full" />
      </div>
      {["w-3/5", "w-2/5", "w-1/2", "w-2/5"].map((width, index) => (
        <div
          key={`${width}-${index}`}
          className="flex items-center gap-3 px-2.5 py-2"
        >
          <Skeleton
            className={`size-12 ${index % 2 ? "rounded-sm" : "rounded-full"}`}
          />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="h-3.5 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
