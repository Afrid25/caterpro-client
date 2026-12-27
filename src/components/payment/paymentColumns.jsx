import { DateCell, PackageCell } from "@/components/booking/BookingCells";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDateTime, formatTaka } from "@/lib/format";
import { PaymentDetails } from "./PaymentDetails";

const CUSTOMER = {
  key: "customer",
  header: "Customer",
  render: ({ customer }) => (
    <div className="md:max-w-56">
      <p className="break-words">{customer?.name}</p>
      <p className="text-sm break-all text-muted-foreground">{customer?.email}</p>
    </div>
  ),
};

const CATERER = {
  key: "caterer",
  header: "Caterer",
  render: ({ manager }) => <span className="break-words">{manager?.businessName}</span>,
};

const PEOPLE = { customer: [CATERER], manager: [CUSTOMER], admin: [CUSTOMER, CATERER] };

/** Columns of a payment list. `role` decides which people are shown. */
export function getPaymentColumns(role, onChanged) {
  return [
    {
      key: "package",
      header: "Payment",
      isCardTitle: true,
      render: ({ packageName, transactionId }) => (
        <span className="block md:max-w-56">
          <span className="block break-words">{packageName}</span>
          <span className="block text-sm font-normal text-muted-foreground">{transactionId}</span>
        </span>
      ),
    },
    ...PEOPLE[role],
    {
      key: "amount",
      header: "Amount and status",
      // Together in one column, so the status is always in view.
      render: ({ amount, method, status }) => (
        <div className="grid justify-items-end gap-1 md:justify-items-start">
          <p className="font-medium">{formatTaka(amount)}</p>
          <StatusBadge status={status} />
          {method && <p className="text-sm text-muted-foreground">{method}</p>}
        </div>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: ({ paidAt, createdAt }) => <span className="lg:whitespace-nowrap">{formatDateTime(paidAt ?? createdAt)}</span>,
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (payment) => <PaymentDetails payment={payment} onClosed={onChanged} />,
    },
  ];
}

/** Columns for completed bookings that are not paid. `renderAction` is optional. */
export function getAwaitingColumns(role, renderAction) {
  return [
    { key: "package", header: "Booking", isCardTitle: true, render: (booking) => <PackageCell booking={booking} /> },
    ...PEOPLE[role],
    { key: "date", header: "Date and guests", render: (booking) => <DateCell booking={booking} /> },
    { key: "total", header: "Total", render: ({ total }) => formatTaka(total) },
    { key: "status", header: "Payment", render: (booking) => <StatusBadge paymentOf={booking} /> },
    ...(renderAction ? [{ key: "actions", header: "", align: "right", render: renderAction }] : []),
  ];
}
