export const CUSTOMER_PAYMENTS_PATH = "/dashboard/customer/payments";
export const MANAGER_PAYMENTS_PATH = "/dashboard/manager/payments";
export const TRANSACTIONS_PATH = "/dashboard/admin/transactions";

/** Completed bookings that are not paid. The rows are bookings, not payments. */
export const AWAITING_FILTER = { status: "completed", paymentStatus: "awaiting" };
