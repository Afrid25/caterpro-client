import { createTabbedList } from "@/lib/tabbedList";

export const EVENTS_PATH = "/dashboard/manager/events";

export const isCalendarView = (searchParams) => searchParams.get("view") === "calendar";

/** Without a month it opens the current one. */
export const getCalendarHref = (month) => `${EVENTS_PATH}?view=calendar${month ? `&month=${month}` : ""}`;

export const eventsList = createTabbedList({
  path: EVENTS_PATH,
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
