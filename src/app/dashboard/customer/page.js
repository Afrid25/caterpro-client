import { redirect } from "next/navigation";

// Until C10.2 builds the overview, the dashboard opens its only page.
export default function CustomerDashboardPage() {
  redirect("/dashboard/customer/bookings");
}
