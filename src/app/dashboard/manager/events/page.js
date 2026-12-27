import { Suspense } from "react";
import { ManagerEvents } from "@/components/manager/ManagerEvents";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Events | CaterPro" };

export default function ManagerEventsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Events</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <ManagerEvents />
      </Suspense>
    </div>
  );
}
