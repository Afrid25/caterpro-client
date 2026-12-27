import { createTabbedList } from "@/lib/tabbedList";

export const MANAGERS_PATH = "/dashboard/admin/managers";

export const managersList = createTabbedList({
  path: MANAGERS_PATH,
  apiPath: "/managers",
  tabs: [
    {
      key: "applications",
      label: "Applications",
      filter: { status: "pending" },
      empty: "No applications are waiting for you.",
    },
    {
      key: "active",
      label: "Active",
      filter: { status: "approved", isActive: "true" },
      empty: "There are no active managers yet. Approve an application, or add one by email.",
    },
    {
      key: "inactive",
      label: "Not active",
      filter: { status: "approved", isActive: "false" },
      empty: "No manager is turned off.",
    },
  ],
});
