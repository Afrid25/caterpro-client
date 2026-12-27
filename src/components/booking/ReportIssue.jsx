import { ActionButton } from "@/components/shared/ActionButton";

const MESSAGE_INPUT = { name: "message", label: "What is wrong?", minLength: 10, maxLength: 1000 };

/** Allowed in every state of a booking, but only one open issue at a time. The server checks it too. */
export function ReportIssue({ booking, isDisabled, onChanged }) {
  const { id, issues } = booking;
  if (issues.some(({ status }) => status === "open")) return null;

  return (
    <ActionButton
      id={id}
      label="Report an issue"
      title="Report an issue?"
      description="CaterPro reads your message and answers on this page. You can report the next issue after the answer."
      path={`/bookings/${id}/issues`}
      method="POST"
      textInput={MESSAGE_INPUT}
      doneMessage="Your issue is sent to CaterPro."
      variant="outline"
      isDisabled={isDisabled}
      onChanged={onChanged}
    />
  );
}
