import { Suspense } from "react";
import { ManagersPanel } from "@/components/admin/ManagersPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Managers | CaterPro" };

export default function ManagersPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Managers</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <ManagersPanel />
      </Suspense>
    </div>
  );
}
