const takaFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

/** 40000 gives ৳40,000 */
export function formatTaka(amount) {
  return `৳${takaFormat.format(amount)}`;
}

/** Gives 14 Jan 2027, always in Bangladesh time. */
export function formatDate(value) {
  const parts = Object.fromEntries(
    dateFormat.formatToParts(new Date(value)).map(({ type, value: text }) => [type, text])
  );
  return `${parts.day} ${parts.month} ${parts.year}`;
}
