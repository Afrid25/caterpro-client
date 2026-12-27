import { redirect } from "next/navigation";

// Until C12.1 builds the overview, the dashboard opens its only page.
export default function AdminDashboardPage() {
  redirect("/dashboard/admin/managers");
}
