import { Suspense } from "react";
import { SettingsPanel } from "@/components/admin/SettingsPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Settings | CaterPro" };

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Settings</h1>
      <Suspense fallback={<RowsSkeleton count={4} />}>
        <SettingsPanel />
      </Suspense>
    </div>
  );
}
