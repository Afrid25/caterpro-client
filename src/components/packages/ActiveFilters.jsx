import Link from "next/link";
import { X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { getClearedView, getPackagesHref } from "./packageQuery";

function getPriceLabel({ minPrice, maxPrice }) {
  if (minPrice === null) return `Up to ${formatTaka(maxPrice)}`;
  if (maxPrice === null) return `From ${formatTaka(minPrice)}`;
  return `${formatTaka(minPrice)} to ${formatTaka(maxPrice)}`;
}

/** Each filter that is on, with the values that turn it off. */
export function getActiveFilters(view, categories) {
  const { search, category, minPrice, maxPrice } = view;
  const categoryName = categories.find(({ slug }) => slug === category)?.name ?? category;
  return [
    search && { key: "search", label: `"${search}"`, off: { search: "" } },
    category && { key: "category", label: categoryName, off: { category: "" } },
    (minPrice !== null || maxPrice !== null) && {
      key: "price",
      label: getPriceLabel(view),
      off: { minPrice: null, maxPrice: null },
    },
  ].filter(Boolean);
}

export function ActiveFilters({ view, filters }) {
  if (!filters.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map(({ key, label, off }) => (
        <Link
          key={key}
          href={getPackagesHref({ ...view, ...off, page: 1 })}
          scroll={false}
          aria-label={`Remove filter ${label}`}
          className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border px-4 text-sm font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 lg:pointer-fine:min-h-9"
        >
          <span className="truncate">{label}</span>
          <X aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      ))}
      <Link href={getPackagesHref(getClearedView(view))} scroll={false} className={buttonVariants({ variant: "link" })}>
        Clear filters
      </Link>
    </div>
  );
}
