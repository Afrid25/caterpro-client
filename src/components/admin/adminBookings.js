import { getStatusLabel } from "@/components/shared/StatusBadge";
import { createFilteredList } from "@/lib/filteredList";

export const ADMIN_BOOKINGS_PATH = "/dashboard/admin/bookings";

const BOOKING_STATUSES = ["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"];
const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"];

const toOptions = (statuses) => statuses.map((value) => ({ value, label: getStatusLabel(value) }));

export const adminBookingsList = createFilteredList({
  path: ADMIN_BOOKINGS_PATH,
  apiPath: "/bookings/all",
  filters: [
    { key: "managerId", label: "Caterer", type: "id", all: "All caterers" },
    { key: "eventDate", label: "Event date", type: "date" },
    { key: "status", label: "Booking status", type: "select", all: "All", options: toOptions(BOOKING_STATUSES) },
    { key: "paymentStatus", label: "Payment status", type: "select", all: "All", options: toOptions(PAYMENT_STATUSES) },
    {
      key: "hasOpenIssue",
      label: "Issues",
      type: "select",
      all: "All",
      options: [
        { value: "true", label: "With an open issue" },
        { value: "false", label: "Without an open issue" },
      ],
    },
    {
      key: "isFraudulent",
      label: "Fraud",
      type: "select",
      all: "All",
      options: [
        { value: "true", label: "Marked as fraud" },
        { value: "false", label: "Not marked" },
      ],
    },
  ],
});
