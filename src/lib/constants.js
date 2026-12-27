/** The API accepts only these values for `eventType`. */
export const EVENT_TYPES = ["Wedding", "Corporate", "Birthday", "Outdoor", "Family", "Other"];

/** The event types that are also a package category. The slug of a category never changes. */
export const EVENT_CATEGORIES = EVENT_TYPES.filter((type) => type !== "Other").map((label) => ({
  label,
  slug: label.toLowerCase(),
}));

export const MAX_GUESTS = 10000;
export const MAX_SEARCH_LENGTH = 60;
export const MAX_PRICE = 100000;
export const MAX_PACKAGE_PHOTOS = 5;
export const MAX_MENU_ITEMS = 40;

/** The order of a menu. The API accepts only these values. */
export const FOOD_CATEGORIES = ["Starter", "Main", "Side", "Dessert", "Drink"];

/** What online payment allows for one booking, in BDT. The server has the same limits. */
export const MIN_BOOKING_TOTAL = 100;
export const MAX_BOOKING_TOTAL = 9999999;
