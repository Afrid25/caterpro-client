import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { PendingListProvider } from "@/components/dashboard/PendingList";
import { Sidebar, SidebarFrame } from "@/components/dashboard/Sidebar";

/** The frame of all three dashboards. The parts read the address, so each needs a Suspense. */
export default function DashboardLayout({ children }) {
  return (
    <PendingListProvider>
      <div className="dashboard-page flex flex-1 flex-col pb-tab-bar md:grid md:grid-cols-[5rem_minmax(0,1fr)] md:pb-0 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <a
          href="#content"
          className="sr-only rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
        <Suspense fallback={<SidebarFrame />}>
          <Sidebar />
        </Suspense>
        <div className="flex min-w-0 flex-1 flex-col">
          <Suspense fallback={<div className="h-16 md:h-19" />}>
            <DashboardHeader />
          </Suspense>
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
        </div>
        <Suspense>
          <DashboardTabs />
        </Suspense>
      </div>
    </PendingListProvider>
  );
}
