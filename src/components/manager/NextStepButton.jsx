import { TriangleAlert } from "lucide-react";
import { ActionButton } from "@/components/shared/ActionButton";
import { getDhakaDate } from "@/lib/dates";
import { formatDate } from "@/lib/format";

/** The one step that is allowed from each state. The server allows no other. */
const NEXT_STEPS = {
  confirmed: {
    to: "preparation",
    label: "Start preparation",
    description: "The customer sees that you are preparing the event. You cannot go back a step.",
    done: "Preparation has started.",
  },
  preparation: {
    to: "in_progress",
    label: "Start event",
    description: "The customer sees that the event is running. You cannot go back a step.",
    done: "The event is in progress.",
  },
  in_progress: {
    to: "completed",
    label: "Mark as completed",
    description: "The customer can pay after this. You cannot go back a step.",
    done: "The event is completed.",
  },
};

function EarlyWarning({ eventDate }) {
  return (
    <p className="flex items-start gap-3 rounded-lg bg-destructive/8 p-3 font-medium">
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
      The event date is {formatDate(eventDate)}, and that day has not come yet.
    </p>
  );
}

/** Moves an event to its next step. Shows nothing when there is none. */
export function NextStepButton({ booking, isDisabled, onChanged, className }) {
  const { id, status, eventDate, eventType, customer } = booking;
  const step = NEXT_STEPS[status];
  if (!step) return null;
  const isEarly = step.to === "completed" && eventDate > getDhakaDate();

  return (
    <ActionButton
      // A new step is a new button, so nothing of the last dialog stays.
      key={step.to}
      id={id}
      label={step.label}
      subject={`${eventType} of ${customer?.name}`}
      title={isEarly ? "Complete this event before its date?" : `${step.label}?`}
      description={step.description}
      path={`/bookings/${id}/progress`}
      body={{ to: step.to }}
      doneMessage={step.done}
      isDisabled={isDisabled}
      onChanged={onChanged}
      className={className}
    >
      {isEarly && <EarlyWarning eventDate={eventDate} />}
    </ActionButton>
  );
}
