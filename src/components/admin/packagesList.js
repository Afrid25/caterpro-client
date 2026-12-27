import { createFilteredList } from "@/lib/filteredList";

export const ADMIN_PACKAGES_PATH = "/dashboard/admin/packages";

export const adminPackagesList = createFilteredList({
  path: ADMIN_PACKAGES_PATH,
  apiPath: "/packages/all",
  filters: [
    { key: "category", label: "Category", type: "slug", all: "All categories" },
    { key: "managerId", label: "Caterer", type: "id", all: "All caterers" },
    {
      key: "visibility",
      label: "Visibility",
      type: "select",
      all: "All packages",
      options: [
        { value: "public", label: "Visible to customers" },
        { value: "hidden", label: "Hidden by an admin" },
        { value: "archived", label: "Archived" },
      ],
    },
  ],
});

/** The badge of a ManagedPackage. */
export function getPackageStatus({ isArchived, isHidden, isAvailable }) {
  if (isArchived) return "archived";
  if (isHidden) return "hidden";
  return isAvailable ? "available" : "unavailable";
}
