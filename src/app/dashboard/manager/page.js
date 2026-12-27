import { redirect } from "next/navigation";

// Until C11.1 builds the overview, the dashboard opens the booking requests.
export default function ManagerDashboardPage() {
  redirect("/dashboard/manager/bookings");
}
