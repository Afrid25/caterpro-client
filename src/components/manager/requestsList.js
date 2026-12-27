import { createTabbedList } from "@/lib/tabbedList";

export const REQUESTS_PATH = "/dashboard/manager/bookings";

export const requestsList = createTabbedList({
  path: REQUESTS_PATH,
  apiPath: "/bookings/managed",
  tabs: [
    { key: "pending", label: "Pending", filter: { status: "pending" }, empty: "New requests will appear here." },
    {
      key: "accepted",
      label: "Accepted",
      filter: { status: "confirmed,preparation,in_progress,completed" },
      empty: "You have not accepted a request yet.",
    },
    {
      key: "closed",
      label: "Closed",
      filter: { status: "rejected,cancelled" },
      empty: "No request was rejected or cancelled.",
    },
  ],
});
