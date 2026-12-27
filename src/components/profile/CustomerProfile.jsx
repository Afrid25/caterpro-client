"use client";

import { useRouter } from "next/navigation";
import { PersonalProfileForm } from "@/components/manager/PersonalProfileForm";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { useApi } from "@/hooks/useApi";

function LoadedForm() {
  const { data, error, isLoading, refetch } = useApi("/users/me");
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton count={4} />;
  return <PersonalProfileForm user={data} privacy="Caterers see your name, email and phone number with your bookings." />;
}

export function CustomerProfile() {
  // Next.js keeps a page alive after leaving it. A new key loads the saved values on each visit.
  const { bfcacheId } = useRouter();
  return (
    <div className="mx-auto max-w-3xl">
      <LoadedForm key={bfcacheId} />
    </div>
  );
}
