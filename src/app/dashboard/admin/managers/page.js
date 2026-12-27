import { Suspense } from "react";
import { AddManagerDialog } from "@/components/admin/AddManagerDialog";
import { ManagersPanel } from "@/components/admin/ManagersPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Managers | CaterPro" };

export default function ManagersPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Managers</h1>
      <div className="mb-4 flex justify-end">
        <AddManagerDialog className="max-md:w-full" />
      </div>
      <Suspense fallback={<RowsSkeleton />}>
        <ManagersPanel />
      </Suspense>
    </div>
  );
}
