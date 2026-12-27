import {
  Ban,
  CalendarCheck,
  ChefHat,
  CircleAlert,
  CircleCheck,
  CircleX,
  Clock,
  Flag,
  PartyPopper,
  Undo2,
} from "lucide-react";
import { cn } from "cn";

const WAITING = "border-border bg-background text-foreground";
const ACTIVE = "border-transparent bg-muted text-foreground";
const DONE = "border-transparent bg-foreground text-background";
const FAILED = "border-transparent bg-destructive/8 text-destructive";
const CLOSED = "border-transparent bg-muted text-muted-foreground";

const BADGES = {
  pending: { label: "Pending", Icon: Clock, style: WAITING },
  awaiting: { label: "Awaiting Payment", Icon: Clock, style: WAITING },
  after_event: { label: "Pays after the event", Icon: Clock, style: WAITING },
  confirmed: { label: "Confirmed", Icon: CalendarCheck, style: ACTIVE },
  preparation: { label: "Preparation", Icon: ChefHat, style: ACTIVE },
  in_progress: { label: "In Progress", Icon: PartyPopper, style: ACTIVE },
  completed: { label: "Completed", Icon: CircleCheck, style: DONE },
  paid: { label: "Paid", Icon: CircleCheck, style: DONE },
  rejected: { label: "Rejected", Icon: CircleX, style: FAILED },
  failed: { label: "Failed", Icon: CircleX, style: FAILED },
  active: { label: "Active", Icon: CircleCheck, style: DONE },
  inactive: { label: "Not active", Icon: Ban, style: CLOSED },
  available: { label: "Available", Icon: CircleCheck, style: DONE },
  unavailable: { label: "Not available", Icon: Ban, style: CLOSED },
  hidden: { label: "Hidden by an admin", Icon: Ban, style: FAILED },
  open: { label: "Open", Icon: CircleAlert, style: FAILED },
  resolved: { label: "Resolved", Icon: CircleCheck, style: DONE },
  open_issue: { label: "Open issue", Icon: CircleAlert, style: FAILED },
  fraud: { label: "Marked as fraud", Icon: Flag, style: FAILED },
  archived: { label: "Archived", Icon: Ban, style: CLOSED },
  cancelled: { label: "Cancelled", Icon: Ban, style: CLOSED },
  refunded: { label: "Refunded", Icon: Undo2, style: CLOSED },
};

export function getStatusLabel(status) {
  return BADGES[status].label;
}

const NEVER_PAID = ["rejected", "cancelled"];

/** A stored "pending" payment means two things: due now, or due after the event. */
function getPaymentKey({ status, paymentStatus, isAwaitingPayment }) {
  if (paymentStatus !== "pending") return paymentStatus;
  if (NEVER_PAID.includes(status)) return null;
  return isAwaitingPayment ? "awaiting" : "after_event";
}

/**
 * `status` shows a booking, payment, partner or package state. `paymentOf` takes a whole booking and shows
 * its payment state. A rejected or cancelled booking has nothing to pay, so no badge.
 */
export function StatusBadge({ status, paymentOf, className }) {
  const badge = BADGES[paymentOf ? getPaymentKey(paymentOf) : status];
  if (!badge) return null;
  const { label, Icon, style } = badge;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm font-medium whitespace-nowrap",
        style,
        className
      )}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {label}
    </span>
  );
}
