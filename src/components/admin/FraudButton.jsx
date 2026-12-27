import { ActionButton } from "@/components/shared/ActionButton";

const NOTE_INPUT = { name: "note", label: "Why is it fraud?", minLength: 5, maxLength: 500 };

/** Marks a booking, or takes the mark away. It changes nothing else about the booking. */
export function FraudButton({ booking, isDisabled, onChanged }) {
  const { id, isFraudulent } = booking;
  const shared = { id, path: `/bookings/${id}/fraud`, isDisabled, onChanged };

  if (isFraudulent) {
    return (
      <ActionButton
        key="remove"
        {...shared}
        label="Remove fraud mark"
        title="Remove the fraud mark?"
        description="Your note is deleted too."
        body={{ isFraudulent: false }}
        doneMessage="The fraud mark is removed."
        variant="outline"
      />
    );
  }
  return (
    <ActionButton
      key="add"
      {...shared}
      label="Mark as fraud"
      title="Mark this booking as fraud?"
      description="Only admins see the mark and your note. The booking and its payment stay unchanged."
      body={{ isFraudulent: true }}
      textInput={NOTE_INPUT}
      doneMessage="The booking is marked as fraud."
      variant="destructive"
    />
  );
}
