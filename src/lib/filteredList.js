import { MAX_SEARCH_LENGTH } from "@/lib/constants";

const ID_PATTERN = /^[a-f\d]{24}$/;
const DATE_PATTERN = /^20\d{2}-\d{2}-\d{2}$/;

/** A real day of this century. Half typed years and days like 31 February are not. */
export function isRealDate(text) {
  if (!DATE_PATTERN.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

const CHECKS = {
  select: ({ options }, text) => options.some(({ value }) => value === text),
  id: (_filter, text) => ID_PATTERN.test(text),
  slug: (_filter, text) => text.length <= MAX_SEARCH_LENGTH,
  date: (_filter, text) => isRealDate(text),
};

/**
 * The address and the API query of a list with a search, filters and pages.
 * `filters`: `{ key, label, type, all, options }`. The same `key` is used in the address and in the API.
 * `select` has fixed `options`. `id` and `slug` get their options from the page. `date` is one day.
 */
export function createFilteredList({ path, apiPath, filters = [] }) {
  /** Reads the address. A value that cannot be right is left out. */
  function readView(searchParams) {
    const page = Number(searchParams.get("page"));
    const values = filters
      .map((filter) => [filter, searchParams.get(filter.key)])
      .filter(([filter, text]) => text && CHECKS[filter.type](filter, text))
      .map(([{ key }, text]) => [key, text]);

    return {
      search: (searchParams.get("search") ?? "").trim().slice(0, MAX_SEARCH_LENGTH),
      values: Object.fromEntries(values),
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  }

  function getHref({ search = "", values = {}, page = 1 } = {}) {
    const chosen = Object.entries(values).filter(([, value]) => value);
    const query = new URLSearchParams({
      ...(search && { search }),
      ...Object.fromEntries(chosen),
      ...(page > 1 && { page }),
    }).toString();
    return query ? `${path}?${query}` : path;
  }

  function getApiPath({ search, values, page }) {
    return `${apiPath}?${new URLSearchParams({ ...(search && { search }), ...values, page })}`;
  }

  return { filters, readView, getHref, getApiPath };
}
