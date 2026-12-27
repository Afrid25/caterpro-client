"use client";

import { Fragment } from "react";
import { useRouter } from "next/navigation";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { useApi } from "@/hooks/useApi";
import { BusinessProfileForm } from "./BusinessProfileForm";
import { PersonalProfileForm } from "./PersonalProfileForm";

function LoadedForms() {
  const business = useApi("/managers/me");
  const personal = useApi("/users/me");
  const failed = [business, personal].find(({ error }) => error);

  if (failed) return <ErrorState error={failed.error} onRetry={failed.refetch} isRetrying={failed.isLoading} />;
  if (!business.data || !personal.data) return <RowsSkeleton count={4} />;
  return (
    <>
      <BusinessProfileForm profile={business.data} />
      <PersonalProfileForm user={personal.data} privacy="Customers do not see this." />
    </>
  );
}

/** Two forms, because each one saves to its own record. */
export function ManagerProfile() {
  // Next.js keeps a page alive after leaving it. A new key loads the saved values on each visit.
  const { bfcacheId } = useRouter();
  return (
    <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-6">
      <Fragment key={bfcacheId}>
        <LoadedForms />
      </Fragment>
    </div>
  );
}
