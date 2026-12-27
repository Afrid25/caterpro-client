"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { ActiveFilters, getActiveFilters } from "./ActiveFilters";
import { FilterPanel } from "./FilterPanel";
import { FilterSheet } from "./FilterSheet";
import { PackageGrid } from "./PackageGrid";
import { getPackagesHref } from "./packageQuery";
import { SearchBox } from "./SearchBox";
import { SortSelect } from "./SortSelect";

function getCountText(total, search) {
  const count = `${total} ${total === 1 ? "package" : "packages"}`;
  return search ? `${count} for "${search}"` : count;
}

function Results({ view, result, filters }) {
  const { data, meta, error } = result;
  if (error) return <ErrorState title="We could not load the packages" error={error} />;

  return (
    <>
      <h2 className="sr-only">Results</h2>
      <p role="status" className="font-medium">
        {getCountText(meta.total, view.search)}
      </p>
      <ActiveFilters view={view} filters={filters} />
      <PackageGrid packages={data} total={meta.total} view={view} hasFilters={filters.length > 0} />
      <Pagination meta={meta} getHref={(page) => getPackagesHref({ ...view, page })} />
    </>
  );
}

/**
 * The controls and the list. The address is the only state: a control changes the address, and
 * the server answers with a new `view` and `result`.
 */
export function PackageBrowser({ view, result, categories }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const filters = getActiveFilters(view, categories);

  /** Any change goes back to page 1, or the visitor could land on an empty page. */
  function changeView(changes, { replace = false } = {}) {
    const href = getPackagesHref({ ...view, ...changes, page: 1 });
    startTransition(() => (replace ? router.replace : router.push)(href, { scroll: false }));
  }

  const filterProps = { view, categories, onChange: changeView, activeCount: filters.length };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
      <FilterPanel {...filterProps} />
      <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          {/* Replace, so Back does not go letter by letter. */}
          <SearchBox value={view.search} onSearch={(search) => changeView({ search }, { replace: true })} />
          <SortSelect value={view.sort} onChange={(sort) => changeView({ sort })} />
        </div>
        {/* Sticks below the page header, which is 4rem high. */}
        <div className="sticky top-16 z-10 -mx-4 bg-background px-4 py-2 md:hidden">
          <FilterSheet {...filterProps} />
        </div>
        <div
          aria-busy={isPending}
          className={cn(
            "grid grid-cols-[minmax(0,1fr)] gap-5 transition-opacity motion-reduce:transition-none",
            isPending && "opacity-50"
          )}
        >
          <Results view={view} result={result} filters={filters} />
        </div>
      </div>
    </div>
  );
}
