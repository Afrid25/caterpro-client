import { CircleX } from "lucide-react";
import { Facts } from "@/components/shared/Facts";
import { MenuList } from "@/components/shared/MenuList";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { Rating } from "@/components/shared/Rating";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate, formatDateTime, formatTaka } from "@/lib/format";
import { BookingProgress } from "./BookingProgress";
import { PdfButton } from "./PdfButton";

function Header({ booking, children }) {
  const { package: item } = booking;
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-4">
        <PlatePhoto src={item.image} sizes="80px" className="size-20 shrink-0" />
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight break-words lg:text-3xl">{item.name}</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            <StatusBadge status={booking.status} />
            <StatusBadge paymentOf={booking} />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 empty:hidden">
        {children}
        <PdfButton booking={booking} />
      </div>
    </div>
  );
}

function Rejection({ reason }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-destructive/8 p-4">
      <CircleX aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
      <div className="min-w-0">
        <p className="font-semibold">The caterer rejected this request</p>
        <p className="mt-1 break-words whitespace-pre-line">{reason}</p>
      </div>
    </div>
  );
}

function Price({ booking }) {
  const { pricePerPerson, guests, total } = booking;
  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <h2 className="text-lg font-semibold">Total</h2>
      <p className="mt-3 text-muted-foreground">
        {formatTaka(pricePerPerson)} × {guests} guests
      </p>
      <p className="font-heading text-3xl font-bold break-words">{formatTaka(total)}</p>
    </section>
  );
}

/** The review that the customer wrote, for all three roles. */
function Review({ review }) {
  if (!review) return null;
  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <h2 className="mb-3 text-lg font-semibold">Review</h2>
      <Rating value={review.rating} />
      <p className="mt-2 break-words whitespace-pre-line">{review.comment}</p>
      <p className="mt-2 text-sm text-muted-foreground">{formatDate(review.createdAt)}</p>
    </section>
  );
}

/** Only for money that arrived. Before that, the badge at the top says enough. */
function Payment({ payment }) {
  if (!payment?.paidAt) return null;
  return (
    <Facts
      title="Payment"
      facts={[
        ["Transaction ID", payment.transactionId],
        ["Method", payment.method],
        ["Paid on", formatDateTime(payment.paidAt)],
        ["Refunded on", payment.refundedAt && formatDateTime(payment.refundedAt)],
      ]}
    />
  );
}

/**
 * One booking for every role. It reads the copy of the package that the booking holds.
 * `contact` is `{ title, facts }` of the other side, `people` names both sides in the timeline,
 * and `children` are the buttons of this reader.
 */
export function BookingDetails({ booking, contact, people, notice, children }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Header booking={booking}>{children}</Header>
      {notice}
      {booking.status === "rejected" && <Rejection reason={booking.rejectionReason} />}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
          <Facts
            title="Event"
            facts={[
              ["Event type", booking.eventType],
              ["Date", formatDate(booking.eventDate)],
              ["Guests", booking.guests],
              ["Location", booking.location],
              ["Special instructions", booking.specialRequirements],
              ["Requested on", formatDate(booking.createdAt)],
            ]}
          />
          <section className="rounded-xl border bg-card p-5 shadow-card">
            <h2 className="mb-4 text-lg font-semibold">Menu</h2>
            <MenuList items={booking.package.menuItems} listClassName="sm:grid-cols-2" />
          </section>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
          <Price booking={booking} />
          <Payment payment={booking.payment} />
          <Review review={booking.review} />
          <BookingProgress booking={booking} people={people} />
          <Facts {...contact} />
        </div>
      </div>
    </div>
  );
}
