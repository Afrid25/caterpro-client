"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Store } from "lucide-react";
import { cn } from "cn";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { SearchInput } from "@/components/shared/SearchInput";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { ManagerActions } from "./ManagerActions";
import {
  getManagersApiPath,
  getManagersHref,
  MANAGER_TABS,
  MANAGERS_PATH,
  readManagersView,
} from "./managerTabs";

function Tabs({ current, search }) {
  return (
    <nav aria-label="Manager lists" className="flex overflow-x-auto border-b">
      {MANAGER_TABS.map((tab) => {
        const isCurrent = tab.key === current.key;
        return (
          <Link
            key={tab.key}
            href={getManagersHref({ tab, search })}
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

function getColumns(onChanged) {
  return [
    {
      key: "businessName",
      header: "Business",
      isCardTitle: true,
      render: ({ businessName, image }) => (
        <span className="flex items-center gap-3 md:max-w-64">
          <PlatePhoto src={image} sizes="40px" className="size-10 shrink-0" />
          <span className="min-w-0 break-words">{businessName}</span>
        </span>
      ),
    },
    {
      key: "user",
      header: "Person",
      render: ({ user }) => (
        <div className="md:max-w-64">
          <p className="break-words">{user.name}</p>
          <p className="text-sm break-all text-muted-foreground">{user.email}</p>
        </div>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (manager) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-nowrap md:justify-end">
          <Link
            href={`${MANAGERS_PATH}/${manager.userId}`}
            aria-label={`Details of ${manager.businessName}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Details
          </Link>
          <ManagerActions manager={manager} onChanged={onChanged} />
        </div>
      ),
    },
  ];
}

function NoRows({ view, total }) {
  const { tab, search } = view;
  // The last row of the last page was just decided.
  const isPageGone = total > 0;
  const message = search ? `Nothing in this list matches "${search}".` : tab.empty;

  return (
    <EmptyState Icon={Store} message={isPageGone ? "This page of the list is empty now." : message}>
      {(isPageGone || search) && (
        <Link
          href={getManagersHref({ tab, search: isPageGone ? search : "" })}
          className={buttonVariants({ variant: "outline" })}
        >
          {isPageGone ? "Go to the first page" : "Clear the search"}
        </Link>
      )}
    </EmptyState>
  );
}

function ManagerRows({ view }) {
  const { data, meta, error, isLoading, refetch } = useApi(getManagersApiPath(view));

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton />;
  if (!data.length) return <NoRows view={view} total={meta.total} />;

  return (
    <>
      <DataTable
        caption={view.tab.label}
        columns={getColumns(refetch)}
        rows={data}
        getRowId={(row) => row.userId}
      />
      <Pagination meta={meta} getHref={(page) => getManagersHref({ ...view, page })} />
    </>
  );
}

/** Applications and managers. The tab, search and page live in the address. */
export function ManagersPanel() {
  const router = useRouter();
  const view = readManagersView(useSearchParams());
  const { tab, search } = view;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <Tabs current={tab} search={search} />
      <SearchInput
        key={search}
        id="manager-search"
        label="Search managers"
        placeholder="Business, name or email"
        defaultValue={search}
        onSearch={(text) => router.push(getManagersHref({ tab, search: text }))}
        className="max-w-md"
      />
      <ManagerRows view={view} />
    </div>
  );
}
