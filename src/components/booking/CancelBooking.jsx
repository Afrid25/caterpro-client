import { ActionButton } from "@/components/shared/ActionButton";
import { formatDate } from "@/lib/format";

/** Only a pending request can be cancelled. The server checks it again. */
export function CancelBooking({ booking, isDisabled, onChanged }) {
  const { id, package: item, eventDate } = booking;
  return (
    <ActionButton
      id={id}
      label="Cancel request"
      subject={item.name}
      title="Cancel this request?"
      description={`${item.name} on ${formatDate(eventDate)}. You cannot undo this, but you can send a new request.`}
      path={`/bookings/${id}/cancel`}
      doneMessage="Your request is cancelled."
      variant="destructive"
      isDisabled={isDisabled}
      onChanged={onChanged}
    />
  );
}
