import { Suspense } from "react";
import { CategoriesPanel } from "@/components/admin/CategoriesPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Categories | CaterPro" };

export default function CategoriesPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Categories</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <CategoriesPanel />
      </Suspense>
    </div>
  );
}
