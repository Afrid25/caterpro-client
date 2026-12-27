"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";

/**
 * Loads the booking of the address. `children` gets `{ booking, isLoading, refetch }`.
 * Call `refetch` after every action, and turn the buttons off while `isLoading`.
 */
export function BookingScreen({ listPath, children }) {
  const { id } = useParams();
  const { data: booking, error, isLoading, refetch } = useApi(`/bookings/${encodeURIComponent(id)}`);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <Link href={listPath} className={buttonVariants({ variant: "ghost", className: "-ml-4 w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        All bookings
      </Link>
      {error && <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />}
      {!error && !booking && <RowsSkeleton count={3} />}
      {!error && booking && children({ booking, isLoading, refetch })}
    </div>
  );
}
