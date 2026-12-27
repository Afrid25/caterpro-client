import { createTabbedList } from "@/lib/tabbedList";

export const eventsList = createTabbedList({
  path: "/dashboard/manager/events",
  apiPath: "/bookings/managed",
  tabs: [
    {
      key: "upcoming",
      label: "Upcoming",
      filter: { status: "confirmed,preparation", sort: "date_asc" },
      empty: "No event is coming up. An accepted request appears here.",
    },
    {
      key: "ongoing",
      label: "Ongoing",
      filter: { status: "in_progress", sort: "date_asc" },
      empty: "No event is running now.",
    },
    {
      key: "completed",
      label: "Completed",
      filter: { status: "completed", sort: "date_desc" },
      empty: "You have not completed an event yet.",
    },
  ],
});
