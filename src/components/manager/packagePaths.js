export const MY_PACKAGES_PATH = "/dashboard/manager/packages";

/** The address of the list. Values that are the default are left out. */
export function getMyPackagesHref({ search = "", page = 1 } = {}) {
  const query = new URLSearchParams({ ...(search && { search }), ...(page > 1 && { page }) }).toString();
  return query ? `${MY_PACKAGES_PATH}?${query}` : MY_PACKAGES_PATH;
}
