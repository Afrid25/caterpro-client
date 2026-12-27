export const MANAGERS_PATH = "/dashboard/admin/managers";

/** `filter` is the part of the API query that belongs to the tab. */
export const MANAGER_TABS = [
  {
    key: "applications",
    label: "Applications",
    filter: { status: "pending" },
    empty: "No applications are waiting for you.",
  },
  {
    key: "active",
    label: "Active",
    filter: { status: "approved", isActive: "true" },
    empty: "There are no active managers yet. Approve an application to add one.",
  },
  {
    key: "inactive",
    label: "Not active",
    filter: { status: "approved", isActive: "false" },
    empty: "No manager is turned off.",
  },
];

/** Reads the address. An unknown tab or page falls back to the first one. */
export function readManagersView(searchParams) {
  const page = Number(searchParams.get("page"));
  return {
    tab: MANAGER_TABS.find(({ key }) => key === searchParams.get("tab")) ?? MANAGER_TABS[0],
    search: (searchParams.get("search") ?? "").trim(),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

/** The address of a view. Values that are the default are left out. */
export function getManagersHref({ tab, search = "", page = 1 }) {
  const query = new URLSearchParams({
    ...(tab.key !== MANAGER_TABS[0].key && { tab: tab.key }),
    ...(search && { search }),
    ...(page > 1 && { page }),
  }).toString();
  return query ? `${MANAGERS_PATH}?${query}` : MANAGERS_PATH;
}

export function getManagersApiPath({ tab, search, page }) {
  return `/managers?${new URLSearchParams({ ...tab.filter, ...(search && { search }), page })}`;
}
