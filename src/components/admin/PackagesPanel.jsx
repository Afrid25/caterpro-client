"use client";

import { FilteredList } from "@/components/shared/FilteredList";
import { useApi } from "@/hooks/useApi";
import { useManagerOptions } from "@/hooks/useManagerOptions";
import { adminPackagesList } from "./packagesList";
import { PackagesTable } from "./PackagesTable";

const SEARCH = { id: "package-search", label: "Search packages", placeholder: "Package name" };

export function PackagesPanel() {
  const managerId = useManagerOptions();
  const categories = useApi("/categories");
  const category = categories.data?.map(({ slug, name }) => ({ value: slug, label: name }));

  return (
    <FilteredList
      list={adminPackagesList}
      search={SEARCH}
      options={{ category, managerId }}
      emptyText="No manager has added a package yet."
    >
      {({ rows, refetch }) => <PackagesTable rows={rows} onChanged={refetch} />}
    </FilteredList>
  );
}
