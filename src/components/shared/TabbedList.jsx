"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { ListRows } from "./ListRows";
import { SearchInput } from "./SearchInput";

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

function getEmpty({ list, view, emptyAction }) {
  const { tab, search } = view;
  if (!search) return { message: tab.empty, action: emptyAction };
  return {
    message: `Nothing in this list matches "${search}".`,
    clearHref: list.getHref({ tab }),
    clearLabel: "Clear the search",
  };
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
      <ListRows
        apiPath={list.getApiPath(view)}
        getHref={(page) => list.getHref({ ...view, page })}
        empty={getEmpty({ list, view, emptyAction })}
        Icon={Icon}
      >
        {({ rows, refetch }) => children({ rows, tab: view.tab, refetch })}
      </ListRows>
    </div>
  );
}
