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

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Dhaka",
});

/** Gives 14 Jan 2027, 5:30 PM, always in Bangladesh time. */
export function formatDateTime(value) {
  return `${formatDate(value)}, ${timeFormat.format(new Date(value))}`;
}

const shortTakaFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

/** 40000 gives ৳40K. Only for the axis of a chart. */
export function formatShortTaka(amount) {
  return `৳${shortTakaFormat.format(amount)}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** 2027-01 gives Jan 2027. Built from the text, so no time zone can move it. */
export function formatMonth(month) {
  const [year, number] = month.split("-");
  return `${MONTHS[Number(number) - 1]} ${year}`;
}
