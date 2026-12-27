import { Suspense } from "react";
import { CustomerProfile } from "@/components/profile/CustomerProfile";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Your profile | CaterPro" };

export default function CustomerProfilePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your profile</h1>
      <Suspense fallback={<RowsSkeleton count={4} />}>
        <CustomerProfile />
      </Suspense>
    </div>
  );
}
