import { getDhakaDate } from "./dates";

const MONTH_PATTERN = /^20\d{2}-(?:0[1-9]|1[0-2])$/;
const DAYS_IN_WEEK = 7;

const toDate = (month) => new Date(`${month}-01T00:00:00Z`);

export const getDhakaMonth = () => getDhakaDate().slice(0, 7);

/** The month of an address, or this month when it cannot be right. */
export function readMonth(text) {
  return MONTH_PATTERN.test(text ?? "") ? text : getDhakaMonth();
}

/** 2026-12 and 1 gives 2027-01. */
export function addMonths(month, count) {
  const date = toDate(month);
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + count, 1)).toISOString().slice(0, 7);
}

/** The weeks of a month from Sunday to Saturday. A day is YYYY-MM-DD, or `null` outside the month. */
export function getWeeks(month) {
  const first = toDate(month);
  const dayCount = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days = [
    ...Array(first.getUTCDay()).fill(null),
    ...Array.from({ length: dayCount }, (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`),
  ];
  return Array.from({ length: Math.ceil(days.length / DAYS_IN_WEEK) }, (_, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_, day) => days[week * DAYS_IN_WEEK + day] ?? null)
  );
}
