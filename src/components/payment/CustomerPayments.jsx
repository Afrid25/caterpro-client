"use client";

import { ReceiptText } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable";
import { ErrorState } from "@/components/shared/ErrorState";
import { TabbedList } from "@/components/shared/TabbedList";
import { useApi } from "@/hooks/useApi";
import { PayButton } from "./PayButton";
import { getAwaitingColumns, getPaymentColumns } from "./paymentColumns";
import { customerPaymentsList } from "./paymentLists";
import { AWAITING_FILTER } from "./paymentPaths";

const AWAITING_PATH = `/bookings/mine?${new URLSearchParams({ ...AWAITING_FILTER, limit: 50 })}`;

/** `answer` comes from `useApi`. Hidden when there is nothing to pay. */
function AwaitingPayment({ answer }) {
  const { data: bookings, error, isLoading, refetch } = answer;
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!bookings?.length) return null;

  const renderPay = (booking) => <PayButton booking={booking} isDisabled={isLoading} onChanged={refetch} />;
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <h2 className="text-lg font-semibold">Awaiting Payment</h2>
      <DataTable
        caption="Completed bookings to pay"
        columns={getAwaitingColumns("customer", renderPay)}
        rows={bookings}
      />
    </section>
  );
}

export function CustomerPayments() {
  const awaiting = useApi(AWAITING_PATH);

  // Opening a payment can change its state, and then its booking may be paid.
  function reload(refetchRows) {
    refetchRows();
    awaiting.refetch();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <AwaitingPayment answer={awaiting} />
      <section className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <h2 className="text-lg font-semibold">Payment history</h2>
        <TabbedList list={customerPaymentsList} label="Payment lists" Icon={ReceiptText}>
          {({ rows, tab, refetch }) => (
            <DataTable caption={`${tab.label} payments`} columns={getPaymentColumns("customer", () => reload(refetch))} rows={rows} />
          )}
        </TabbedList>
      </section>
    </div>
  );
}
