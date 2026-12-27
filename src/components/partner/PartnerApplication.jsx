"use client";

import { useState } from "react";
import { Clock3 } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { useApi } from "@/hooks/useApi";
import { PartnerForm } from "./PartnerForm";

function RejectedNotice({ reason }) {
  return (
    <div className="mb-6 rounded-lg bg-destructive/8 p-4">
      <p className="font-semibold">Your last application was not approved.</p>
      <p className="mt-1 break-words">Reason: {reason}</p>
      <p className="mt-1">Change the details below and send it again.</p>
    </div>
  );
}

/** For a customer: the form, or the state of the application they already sent. */
export function PartnerApplication() {
  const { data, error, isLoading, refetch } = useApi("/managers/application");
  const [sent, setSent] = useState(null);
  const profile = sent ?? data;

  if (isLoading && !profile) return <RowsSkeleton count={4} />;
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (profile && profile.status !== "rejected") {
    return (
      <EmptyState
        Icon={Clock3}
        message={`Your application for ${profile.businessName} is being reviewed. You get access as a partner after an admin approves it.`}
      />
    );
  }

  return (
    <>
      {profile && <RejectedNotice reason={profile.rejectionReason} />}
      <PartnerForm profile={profile} onSent={setSent} onAlreadyApplied={refetch} />
    </>
  );
}
