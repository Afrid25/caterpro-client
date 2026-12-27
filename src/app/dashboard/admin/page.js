import { Suspense } from "react";
import { AdminOverview } from "@/components/dashboard/AdminOverview";
import { StatsSkeleton } from "@/components/dashboard/StatsScreen";

export const metadata = { title: "Platform overview | CaterPro" };

export default function AdminDashboardPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Platform overview</h1>
      <Suspense fallback={<StatsSkeleton />}>
        <AdminOverview />
      </Suspense>
    </div>
  );
}
