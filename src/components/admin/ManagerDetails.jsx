"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import { Photo } from "@/components/shared/Photo";
import { PlateMotif } from "@/components/shared/PlateMotif";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { formatDate } from "@/lib/format";
import { ManagerActions } from "./ManagerActions";
import { MANAGERS_PATH } from "./managerTabs";

function getBadge({ status, user }) {
  if (status !== "approved") return status;
  return user.isActive ? "active" : "inactive";
}

function Facts({ title, facts }) {
  return (
    <section className="rounded-xl border p-5 shadow-card">
      <h2 className="text-lg font-semibold">{title}</h2>
      <dl className="mt-3 grid gap-3">
        {facts.filter(([, value]) => value).map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="break-words whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// TODO S05.1 and S06.1: show the packages, recent bookings and open bookings of this manager.
function Details({ manager, onChanged }) {
  const { businessName, description, contactNumber, address, image, rejectionReason, user } = manager;

  return (
    <>
      <div className="flex flex-col gap-5 md:flex-row md:items-start">
        <div className="relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted md:w-64">
          <Photo
            src={image}
            alt={`Photo of ${businessName}`}
            sizes="(min-width: 768px) 256px, 100vw"
            className="object-cover"
            fallback={<PlateMotif className="w-2/5" />}
          />
        </div>
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight break-words lg:text-[2.75rem] lg:leading-[1.1]">
            {businessName}
          </h1>
          <StatusBadge status={getBadge(manager)} className="mt-3" />
          <div className="mt-5 flex flex-wrap gap-2">
            <ManagerActions manager={manager} onChanged={onChanged} />
          </div>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <Facts
          title="Business"
          facts={[
            ["About", description],
            ["Contact number", contactNumber],
            ["Address", address],
            ["Reason for the rejection", rejectionReason],
          ]}
        />
        <Facts
          title="Account"
          facts={[
            ["Name", user.name],
            ["Email", user.email],
            ["Phone", user.phone],
            ["Registered", formatDate(user.createdAt)],
          ]}
        />
      </div>
    </>
  );
}

/** One application or manager, with everything an admin needs to decide. */
export function ManagerDetails() {
  const { id } = useParams();
  const { data, error, isLoading, refetch } = useApi(`/managers/${encodeURIComponent(id)}`);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Link href={MANAGERS_PATH} className={buttonVariants({ variant: "ghost", className: "w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        All managers
      </Link>
      {error && <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />}
      {!error && !data && <RowsSkeleton count={3} />}
      {!error && data && <Details manager={data} onChanged={refetch} />}
    </div>
  );
}
