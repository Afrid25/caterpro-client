import { MAX_SEARCH_LENGTH } from "@/lib/constants";

/**
 * The address and the API query of a list with tabs, a search and pages.
 * `tabs`: `{ key, label, filter, empty }`. `filter` is the part of the API query that belongs to the tab.
 * A tab with its own `apiPath` reads that one instead.
 * The first tab is the default. Values that are the default stay out of the address.
 */
export function createTabbedList({ path, apiPath, tabs }) {
  /** Reads the address. An unknown tab or page falls back to the first one. */
  function readView(searchParams) {
    const page = Number(searchParams.get("page"));
    return {
      tab: tabs.find(({ key }) => key === searchParams.get("tab")) ?? tabs[0],
      search: (searchParams.get("search") ?? "").trim().slice(0, MAX_SEARCH_LENGTH),
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  }

  function getHref({ tab = tabs[0], search = "", page = 1 } = {}) {
    const query = new URLSearchParams({
      ...(tab.key !== tabs[0].key && { tab: tab.key }),
      ...(search && { search }),
      ...(page > 1 && { page }),
    }).toString();
    return query ? `${path}?${query}` : path;
  }

  function getApiPath({ tab, search, page }) {
    return `${tab.apiPath ?? apiPath}?${new URLSearchParams({ ...tab.filter, ...(search && { search }), page })}`;
  }

  return { tabs, readView, getHref, getApiPath };
}
