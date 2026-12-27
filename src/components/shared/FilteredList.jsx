"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ListFilters } from "./ListFilters";
import { ListRows } from "./ListRows";
import { SearchInput } from "./SearchInput";

/**
 * A private list with a search, filters and pages, which all live in the address.
 * `list` comes from `createFilteredList`. `options` holds the choices of filters that need the API, by key.
 * `emptyText` is for a list without any row. `children` gets `{ rows, refetch }` and draws the rows.
 */
export function FilteredList({ list, search, options, Icon, emptyText, children }) {
  const router = useRouter();
  const view = list.readView(useSearchParams());
  const { search: text, values } = view;
  const isNarrowed = Boolean(text) || Object.keys(values).length > 0;
  const noMatchText = list.filters.length ? "Nothing matches this search and these filters." : "Nothing matches this search.";
  const empty = isNarrowed
    ? { message: noMatchText, clearHref: list.getHref(), clearLabel: "Show all" }
    : { message: emptyText };

  // A change starts again at the first page.
  const open = (change) => router.push(list.getHref({ search: text, values, ...change }));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <SearchInput
          key={text}
          {...search}
          defaultValue={text}
          onSearch={(next) => open({ search: next })}
          className="w-full max-w-md"
        />
        {isNarrowed && (
          <Link href={list.getHref()} className={buttonVariants({ variant: "link" })}>
            Clear all
          </Link>
        )}
      </div>
      {list.filters.length > 0 && (
        <ListFilters
          filters={list.filters}
          values={values}
          options={options}
          onChange={(key, value) => open({ values: { ...values, [key]: value } })}
        />
      )}
      <ListRows
        apiPath={list.getApiPath(view)}
        getHref={(page) => list.getHref({ ...view, page })}
        empty={empty}
        Icon={Icon}
      >
        {children}
      </ListRows>
    </div>
  );
}
