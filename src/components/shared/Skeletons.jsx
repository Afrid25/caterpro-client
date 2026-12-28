import { cn } from "cn";

export function Skeleton({ className }) {
  return (
    <div className={cn("animate-pulse rounded-lg bg-skeleton motion-reduce:animate-none", className)} />
  );
}

function getKeys(count) {
  return Array.from({ length: count }, (_, index) => index);
}

/** Same shape as PackageCard. */
export function PackageCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="flex flex-1 flex-col p-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="mt-3 h-6 w-4/5" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-2/3" />
        <Skeleton className="mt-6 h-6 w-32" />
        <Skeleton className="mt-5 h-11 w-full" />
      </div>
    </div>
  );
}

/** Table rows on wide screens, stacked cards on phones. */
export function RowsSkeleton({ count = 5 }) {
  return (
    <div role="status" className="flex flex-col gap-3">
      <span className="sr-only">Loading</span>
      {getKeys(count).map((key) => (
        <Skeleton key={key} className="h-32 rounded-xl md:h-14" />
      ))}
    </div>
  );
}
