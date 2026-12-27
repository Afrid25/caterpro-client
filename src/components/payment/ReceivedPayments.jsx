"use client";

import Link from "next/link";
import { ReceiptText } from "lucide-react";
import { REQUESTS_PATH } from "@/components/manager/requestsList";
import { DataTable } from "@/components/shared/DataTable";
import { TabbedList } from "@/components/shared/TabbedList";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { getAwaitingColumns, getPaymentColumns } from "./paymentColumns";
import { AWAITING_KEY, managerPaymentsList, transactionsList } from "./paymentLists";
import { RevenueCards } from "./RevenueCards";

function BookingLink({ id, package: item }) {
  return (
    <Link
      href={`${REQUESTS_PATH}/${id}`}
      aria-label={`Details: ${item.name}`}
      className={buttonVariants({ variant: "outline" })}
    >
      Details
    </Link>
  );
}

/** Revenue, the list of payments, and the completed bookings that are not paid. Nothing here changes a payment. */
function ReceivedPayments({ role, list, search, renderAwaitingAction }) {
  const summary = useApi("/payments/summary");

  // Opening a payment can change its state, and then the sums change too.
  function reload(refetchRows) {
    refetchRows();
    summary.refetch();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <RevenueCards summary={summary} />
      <TabbedList list={list} label="Payment lists" search={search} Icon={ReceiptText}>
        {({ rows, tab, refetch }) => (
          <DataTable
            caption={tab.label}
            columns={
              tab.key === AWAITING_KEY
                ? getAwaitingColumns(role, renderAwaitingAction)
                : getPaymentColumns(role, () => reload(refetch))
            }
            rows={rows}
          />
        )}
      </TabbedList>
    </div>
  );
}

export function ManagerPayments() {
  return <ReceivedPayments role="manager" list={managerPaymentsList} renderAwaitingAction={BookingLink} />;
}

export function Transactions() {
  return (
    <ReceivedPayments
      role="admin"
      list={transactionsList}
      search={{ id: "transaction-search", label: "Search transactions", placeholder: "Transaction ID, name or email" }}
    />
  );
}
