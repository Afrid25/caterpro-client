"use client";

import Link from "next/link";
import { useListApi } from "@/components/dashboard/PendingList";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { Pagination } from "./Pagination";
import { RowsSkeleton } from "./Skeletons";

function NoRows({ total, getHref, empty, Icon }) {
  // The last row of the last page has just left this list.
  const isPageGone = total > 0;
  const { message, clearHref, clearLabel, action } = isPageGone
    ? { message: "This page of the list is empty now.", clearHref: getHref(1), clearLabel: "Go to the first page" }
    : empty;

  return (
    <EmptyState Icon={Icon} message={message}>
      {clearHref ? (
        <Link href={clearHref} className={buttonVariants({ variant: "outline" })}>
          {clearLabel}
        </Link>
      ) : (
        action
      )}
    </EmptyState>
  );
}

/**
 * One page of a private list, with loading, error and empty states. `getHref(page)` is the address of a page.
 * `empty`: `{ message, clearHref, clearLabel, action }`. The link wins over the action.
 * `children` gets `{ rows, refetch }` and draws the rows.
 */
export function ListRows({ apiPath, getHref, empty, Icon, children }) {
  const { data, meta, error, isLoading, refetch } = useListApi(apiPath);

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton />;
  if (!data.length) return <NoRows total={meta.total} getHref={getHref} empty={empty} Icon={Icon} />;

  return (
    <>
      {children({ rows: data, refetch })}
      <Pagination meta={meta} getHref={getHref} />
    </>
  );
}
