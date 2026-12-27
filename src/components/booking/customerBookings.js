import { createTabbedList } from "@/lib/tabbedList";
import { CUSTOMER_BOOKINGS_PATH } from "./bookingPaths";

export const customerBookingsList = createTabbedList({
  path: CUSTOMER_BOOKINGS_PATH,
  apiPath: "/bookings/mine",
  tabs: [
    { key: "all", label: "All", filter: {}, empty: "You have no bookings yet." },
    {
      key: "pending",
      label: "Pending",
      filter: { status: "pending" },
      empty: "No request is waiting for an answer.",
    },
    {
      key: "active",
      label: "Active",
      filter: { status: "confirmed,preparation,in_progress" },
      empty: "No confirmed event is coming up.",
    },
    { key: "completed", label: "Completed", filter: { status: "completed" }, empty: "No event is completed yet." },
    {
      key: "closed",
      label: "Closed",
      filter: { status: "rejected,cancelled" },
      empty: "No booking was rejected or cancelled.",
    },
  ],
});
