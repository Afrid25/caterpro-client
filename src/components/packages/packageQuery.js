import { MAX_GUESTS, MAX_PRICE, MAX_SEARCH_LENGTH } from "@/lib/constants";

export const PACKAGES_PATH = "/packages";
export const PACKAGES_PER_PAGE = 9;

/** The first one is the default, so it stays out of the address. */
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

const MAX_SLUG_LENGTH = 60;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function readText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** A whole number between the limits, or `null`. */
export function readNumber(value, min, max) {
  if (typeof value !== "string" || !/^\d+$/.test(value.trim())) return null;
  const number = Number(value);
  return number >= min && number <= max ? number : null;
}

/** The event details from Home. They filter nothing: the details and booking pages use them. */
export function readPlan(params) {
  return {
    eventDate: DATE_PATTERN.test(params.eventDate) ? params.eventDate : "",
    guests: readNumber(params.guests, 1, MAX_GUESTS),
  };
}

/**
 * Reads the address. A bad value falls back to its default, so any address opens a page.
 * `path` is the page that shows the list. Every link of the view stays on it.
 */
export function readPackageView(params, path = PACKAGES_PATH) {
  const minPrice = readNumber(params.minPrice, 0, MAX_PRICE);
  const maxPrice = readNumber(params.maxPrice, 0, MAX_PRICE);
  const isPriceOrderWrong = minPrice !== null && maxPrice !== null && minPrice > maxPrice;

  return {
    path,
    search: readText(params.search, MAX_SEARCH_LENGTH),
    category: readText(params.category, MAX_SLUG_LENGTH),
    minPrice: isPriceOrderWrong ? null : minPrice,
    maxPrice: isPriceOrderWrong ? null : maxPrice,
    sort: SORT_OPTIONS.find(({ value }) => value === params.sort)?.value ?? SORT_OPTIONS[0].value,
    page: readNumber(params.page, 1, Number.MAX_SAFE_INTEGER) ?? 1,
    ...readPlan(params),
  };
}

function toQuery(values) {
  const used = Object.entries(values).filter(([, value]) => value !== null && value !== "");
  return new URLSearchParams(used).toString();
}

function withQuery(path, values) {
  const query = toQuery(values);
  return query ? `${path}?${query}` : path;
}

/** The address of one package, with the event details and the page of its reviews. */
export function getPackageHref(id, values) {
  return withQuery(`${PACKAGES_PATH}/${id}`, values);
}

/** The address of a view. Defaults are left out. */
export function getPackagesHref({ path, sort, page, ...view }) {
  return withQuery(path, {
    ...view,
    sort: sort === SORT_OPTIONS[0].value ? null : sort,
    page: page > 1 ? page : null,
  });
}

/** The same view without filters. The event details are not filters, so they stay. */
export function getClearedView({ path, eventDate, guests }) {
  return { ...readPackageView({}, path), eventDate, guests };
}

/** Only the names that the API knows. */
export function getPackagesApiPath({ search, category, minPrice, maxPrice, sort, page }) {
  return withQuery("/packages", { search, category, minPrice, maxPrice, sort, page, limit: PACKAGES_PER_PAGE });
}

export function getPlanQuery({ eventDate, guests }) {
  return toQuery({ eventDate, guests });
}
