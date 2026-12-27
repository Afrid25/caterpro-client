export const CUSTOMER_BOOKINGS_PATH = "/dashboard/customer/bookings";

/** The confirmation after sending. `isSame` is false when the saved request differs from the form. */
export function getSentRequestHref(id, isSame) {
  return `${CUSTOMER_BOOKINGS_PATH}/${id}?new=${isSame ? "1" : "changed"}`;
}
