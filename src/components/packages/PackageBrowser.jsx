import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { PackageGrid } from "./PackageGrid";
import { getPackagesHref } from "./packageQuery";

function getCountText(total, search) {
  const count = `${total} ${total === 1 ? "package" : "packages"}`;
  return search ? `${count} for "${search}"` : count;
}

/** `result` is the answer of `GET /packages` for this `view`. */
export function PackageBrowser({ view, result }) {
  const { data, meta, error } = result;
  if (error) return <ErrorState title="We could not load the packages" error={error} />;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <p role="status" className="font-medium">
        {getCountText(meta.total, view.search)}
      </p>
      <PackageGrid packages={data} total={meta.total} view={view} hasFilters={false} />
      <Pagination meta={meta} getHref={(page) => getPackagesHref({ ...view, page })} />
    </div>
  );
}
