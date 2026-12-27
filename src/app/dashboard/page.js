import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

async function OpenOwnDashboard() {
  const user = await getCurrentUser();
  redirect(user ? `/dashboard/${user.role}` : "/login");
}

export default function DashboardPage() {
  return (
    <Suspense>
      <OpenOwnDashboard />
    </Suspense>
  );
}
