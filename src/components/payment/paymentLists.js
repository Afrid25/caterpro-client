import { createTabbedList } from "@/lib/tabbedList";
import { AWAITING_FILTER, CUSTOMER_PAYMENTS_PATH, MANAGER_PAYMENTS_PATH, TRANSACTIONS_PATH } from "./paymentPaths";

export const AWAITING_KEY = "awaiting";

const PAYMENT_TABS = [
  { key: "all", label: "All", filter: {}, empty: "There are no payments yet." },
  { key: "paid", label: "Paid", filter: { status: "paid" }, empty: "No payment is received yet." },
  { key: "pending", label: "Pending", filter: { status: "pending" }, empty: "No payment is waiting for a result." },
  { key: "failed", label: "Failed", filter: { status: "failed" }, empty: "No payment has failed." },
  { key: "refunded", label: "Refunded", filter: { status: "refunded" }, empty: "No payment was refunded." },
];

function getAwaitingTab(apiPath) {
  return {
    key: AWAITING_KEY,
    label: "Awaiting Payment",
    apiPath,
    filter: AWAITING_FILTER,
    empty: "Every completed booking is paid.",
  };
}

export const customerPaymentsList = createTabbedList({
  path: CUSTOMER_PAYMENTS_PATH,
  apiPath: "/payments/mine",
  tabs: PAYMENT_TABS,
});

export const managerPaymentsList = createTabbedList({
  path: MANAGER_PAYMENTS_PATH,
  apiPath: "/payments/managed",
  tabs: [...PAYMENT_TABS, getAwaitingTab("/bookings/managed")],
});

export const transactionsList = createTabbedList({
  path: TRANSACTIONS_PATH,
  apiPath: "/payments/all",
  tabs: [...PAYMENT_TABS, getAwaitingTab("/bookings/all")],
});
