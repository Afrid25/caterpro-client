"use client";

import { ErrorState } from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/shared/Skeletons";
import { useApi } from "@/hooks/useApi";
import { StatGrid } from "./StatGrid";

export function StatsSkeleton() {
  return (
    <div role="status" className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <span className="sr-only">Loading</span>
      <StatGrid>
        {["a", "b", "c", "d"].map((key) => (
          <Skeleton key={key} className="h-28 rounded-xl" />
        ))}
      </StatGrid>
      <Skeleton className="h-72 rounded-xl" />
    </div>
  );
}

/** Loads the numbers of an overview page. `children` gets `{ stats, refetch }`. */
export function StatsScreen({ path, children }) {
  const { data: stats, error, isLoading, refetch } = useApi(path);

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!stats) return <StatsSkeleton />;
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-6">{children({ stats, refetch })}</div>;
}
