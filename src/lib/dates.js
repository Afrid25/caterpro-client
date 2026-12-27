const DAY_MS = 24 * 60 * 60 * 1000;

const partsFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * Today in Bangladesh as YYYY-MM-DD, or a day some days later. Event dates have the same shape,
 * so two days are compared as text. Bangladesh has no daylight saving time.
 */
export function getDhakaDate(daysLater = 0) {
  const date = new Date(Date.now() + daysLater * DAY_MS);
  const parts = Object.fromEntries(partsFormat.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
