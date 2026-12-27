"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";

/**
 * Loads the record of the address. `getApiPath(id)` gives its API path.
 * `children` gets `{ record, refetch }`.
 */
export function RecordScreen({ listPath, listLabel, getApiPath, children }) {
  const { id } = useParams();
  const { data: record, error, isLoading, refetch } = useApi(getApiPath(encodeURIComponent(id)));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Link href={listPath} className={buttonVariants({ variant: "ghost", className: "-ml-4 w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        {listLabel}
      </Link>
      {error && <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />}
      {!error && !record && <RowsSkeleton count={3} />}
      {!error && record && children({ record, refetch })}
    </div>
  );
}
