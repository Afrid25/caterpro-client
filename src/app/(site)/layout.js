import { Suspense } from "react";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function SiteLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col pb-tab-bar md:pb-0">
      <a
        href="#content"
        className="sr-only rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <Suspense>
        <BottomTabs />
      </Suspense>
    </div>
  );
}
