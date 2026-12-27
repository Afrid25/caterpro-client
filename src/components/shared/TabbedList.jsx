"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { Pagination } from "./Pagination";
import { SearchInput } from "./SearchInput";
import { RowsSkeleton } from "./Skeletons";

function Tabs({ list, view, label }) {
  return (
    <nav aria-label={label} className="flex overflow-x-auto border-b">
      {list.tabs.map((tab) => {
        const isCurrent = tab.key === view.tab.key;
        return (
          <Link
            key={tab.key}
            href={list.getHref({ tab, search: view.search })}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex h-11 shrink-0 items-center border-b-2 border-transparent px-4 font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
              isCurrent && "border-primary text-primary hover:text-primary"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

function NoRows({ list, view, total, Icon, emptyAction }) {
  const { tab, search } = view;
  // The last row of the last page has just moved to another tab.
  const isPageGone = total > 0;
  const message = search ? `Nothing in this list matches "${search}".` : tab.empty;

  return (
    <EmptyState Icon={Icon} message={isPageGone ? "This page of the list is empty now." : message}>
      {isPageGone || search ? (
        <Link
          href={list.getHref({ tab, search: isPageGone ? search : "" })}
          className={buttonVariants({ variant: "outline" })}
        >
          {isPageGone ? "Go to the first page" : "Clear the search"}
        </Link>
      ) : (
        emptyAction
      )}
    </EmptyState>
  );
}

function Rows({ list, view, Icon, emptyAction, children }) {
  const { data, meta, error, isLoading, refetch } = useApi(list.getApiPath(view));

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton />;
  if (!data.length) return <NoRows list={list} view={view} total={meta.total} Icon={Icon} emptyAction={emptyAction} />;

  return (
    <>
      {children({ rows: data, tab: view.tab, refetch })}
      <Pagination meta={meta} getHref={(page) => list.getHref({ ...view, page })} />
    </>
  );
}

/**
 * A private list with tabs and pages. The tab, search and page live in the address.
 * `list` comes from `createTabbedList`. `search` is `{ id, label, placeholder }`, or nothing for no search.
 * `children` gets `{ rows, tab, refetch }` and draws the rows.
 */
export function TabbedList({ list, label, search, Icon, emptyAction, children }) {
  const router = useRouter();
  const view = list.readView(useSearchParams());

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <Tabs list={list} view={view} label={label} />
      {search && (
        <SearchInput
          key={view.search}
          {...search}
          defaultValue={view.search}
          onSearch={(text) => router.push(list.getHref({ tab: view.tab, search: text }))}
          className="max-w-md"
        />
      )}
      <Rows list={list} view={view} Icon={Icon} emptyAction={emptyAction}>
        {children}
      </Rows>
    </div>
  );
}
