import { ActionButton, REASON_INPUT } from "@/components/shared/ActionButton";
import { formatDate, formatTaka } from "@/lib/format";
import { getSameDateText } from "./SameDateNotice";

/** Accept and Reject for a pending request. There is no way to change the price. */
export function RequestActions({ booking, isDisabled, onChanged }) {
  const { id, customer, guests, eventDate, total } = booking;
  const sameDateText = getSameDateText(booking);
  const shared = { id, isDisabled, onChanged };

  return (
    <>
      <ActionButton
        {...shared}
        label="Accept"
        title="Accept this request?"
        description={`${customer?.name}, ${guests} guests on ${formatDate(eventDate)}, for ${formatTaka(total)}. The customer cannot cancel after this.`}
        path={`/bookings/${id}/accept`}
        doneMessage="The request is accepted."
      >
        {sameDateText && <p className="rounded-lg bg-muted p-3 font-medium">{sameDateText}</p>}
      </ActionButton>
      <ActionButton
        {...shared}
        label="Reject"
        title="Reject this request?"
        description="The customer will read your reason. You cannot undo this."
        path={`/bookings/${id}/reject`}
        doneMessage="The request is rejected."
        variant="destructive"
        textInput={REASON_INPUT}
      />
    </>
  );
}
