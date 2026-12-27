"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { SearchInput } from "@/components/shared/SearchInput";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { MAX_SEARCH_LENGTH } from "@/lib/constants";
import { formatTaka } from "@/lib/format";
import { DeletePackage } from "./DeletePackage";
import { MenuSheet } from "./MenuSheet";
import { getMyPackagesHref, MY_PACKAGES_PATH } from "./packagePaths";

const NEW_PATH = `${MY_PACKAGES_PATH}/new`;

function readView(searchParams) {
  const page = Number(searchParams.get("page"));
  return {
    search: (searchParams.get("search") ?? "").trim().slice(0, MAX_SEARCH_LENGTH),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

function getStatus({ isHidden, isAvailable }) {
  if (isHidden) return "hidden";
  return isAvailable ? "available" : "unavailable";
}

function getColumns(onChanged) {
  return [
    {
      key: "name",
      header: "Package",
      isCardTitle: true,
      render: ({ name, image, category }) => (
        <span className="flex items-center gap-3 md:max-w-72">
          <PlatePhoto src={image} sizes="48px" className="size-12 shrink-0" />
          <span className="min-w-0">
            <span className="block break-words">{name}</span>
            <span className="block text-sm font-normal text-muted-foreground">{category?.name}</span>
          </span>
        </span>
      ),
    },
    {
      key: "pricePerPerson",
      header: "Price",
      render: ({ pricePerPerson, minGuests }) => (
        <div>
          <p>{formatTaka(pricePerPerson)} per person</p>
          <p className="text-sm text-muted-foreground">From {minGuests} guests</p>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (item) => <StatusBadge status={getStatus(item)} /> },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (item) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-nowrap md:justify-end">
          <MenuSheet item={item} />
          <Link
            href={`${MY_PACKAGES_PATH}/${item.id}/edit`}
            aria-label={`Edit ${item.name}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Edit
          </Link>
          <DeletePackage item={item} onDeleted={onChanged} />
        </div>
      ),
    },
  ];
}

function NoRows({ search, total }) {
  if (total > 0 || search) {
    const message = total > 0 ? "This page of the list is empty now." : `No package matches "${search}".`;
    return (
      <EmptyState message={message}>
        <Link
          href={getMyPackagesHref({ search: total > 0 ? search : "" })}
          className={buttonVariants({ variant: "outline" })}
        >
          {total > 0 ? "Go to the first page" : "Clear the search"}
        </Link>
      </EmptyState>
    );
  }
  return (
    <EmptyState message="You have no packages yet. Customers find you through your packages.">
      <Link href={NEW_PATH} className={buttonVariants()}>
        Create your first package
      </Link>
    </EmptyState>
  );
}

function PackageRows({ view }) {
  const { data, meta, error, isLoading, refetch } = useApi(`/packages/mine?${new URLSearchParams(view)}`);

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton />;
  if (!data.length) return <NoRows search={view.search} total={meta.total} />;

  return (
    <>
      <DataTable caption="Your packages" columns={getColumns(refetch)} rows={data} />
      <Pagination meta={meta} getHref={(page) => getMyPackagesHref({ ...view, page })} />
    </>
  );
}

/** The packages of the manager. The search and page live in the address. */
export function MyPackages() {
  const router = useRouter();
  const view = readView(useSearchParams());

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchInput
          key={view.search}
          id="package-search"
          label="Search your packages"
          placeholder="Package name"
          defaultValue={view.search}
          onSearch={(search) => router.push(getMyPackagesHref({ search }))}
          className="w-full max-w-md"
        />
        <Link href={NEW_PATH} className={buttonVariants({ className: "max-md:w-full" })}>
          <Plus aria-hidden="true" />
          New package
        </Link>
      </div>
      <PackageRows view={view} />
    </div>
  );
}
