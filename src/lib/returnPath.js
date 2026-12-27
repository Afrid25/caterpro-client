const DEFAULT_PATH = "/dashboard";
// Any origin works here. It only shows whether the path leaves the site.
const PROBE_ORIGIN = "http://caterpro.invalid";

/** Gives the path only when it stays on this site. Otherwise the dashboard. */
export function getSafeReturnPath(value) {
  if (typeof value !== "string" || !/^\/(?![/\\])/.test(value)) return DEFAULT_PATH;
  // Browsers drop tabs and line breaks, so "/\t/example.com" would leave the site.
  if (!URL.canParse(value, PROBE_ORIGIN)) return DEFAULT_PATH;
  const url = new URL(value, PROBE_ORIGIN);
  return url.origin === PROBE_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : DEFAULT_PATH;
}

/** Address of the login or register page that remembers where to go next. */
export function withReturnPath(pathname, returnTo) {
  return returnTo === DEFAULT_PATH ? pathname : `${pathname}?returnTo=${encodeURIComponent(returnTo)}`;
}
