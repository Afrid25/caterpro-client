import { redirect } from "next/navigation";

// Until C11.1 builds the overview, the dashboard opens its only page.
export default function ManagerDashboardPage() {
  redirect("/dashboard/manager/packages");
}
