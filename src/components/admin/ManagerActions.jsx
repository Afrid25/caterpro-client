import { ActionButton, REASON_INPUT } from "@/components/shared/ActionButton";

const ACTIONS = {
  approve: {
    label: "Approve",
    path: "approve",
    title: (name) => `Approve ${name}?`,
    description: "The applicant becomes a manager at once and can open the manager dashboard.",
    done: (name) => `${name} is approved.`,
    variant: "default",
  },
  reject: {
    label: "Reject",
    path: "reject",
    title: (name) => `Reject ${name}?`,
    description: "The applicant sees your reason and can change the application and send it again.",
    done: (name) => `${name} is rejected.`,
    variant: "destructive",
    textInput: REASON_INPUT,
  },
  deactivate: {
    label: "Deactivate",
    path: "active",
    body: { isActive: false },
    title: (name) => `Deactivate ${name}?`,
    description: "Their packages are hidden and they cannot use the manager dashboard until you activate them again.",
    done: (name) => `${name} is not active now.`,
    variant: "destructive",
  },
  activate: {
    label: "Activate",
    path: "active",
    body: { isActive: true },
    title: (name) => `Activate ${name}?`,
    description: "They can use the manager dashboard again, and their packages are visible.",
    done: (name) => `${name} is active again.`,
    variant: "default",
  },
};

function getActionKeys({ status, user }) {
  if (status === "pending") return ["approve", "reject"];
  if (status === "approved") return [user.isActive ? "deactivate" : "activate"];
  return [];
}

/** Only the details page knows how many bookings are open. */
function getOpenBookingsText(count) {
  if (!count) return "";
  return `${count} ${count === 1 ? "booking is" : "bookings are"} still open, and nobody can continue them meanwhile. `;
}

/** The buttons that fit the state of this manager or application. `onChanged` loads it again. */
export function ManagerActions({ manager, onChanged }) {
  const { userId, businessName, openBookingCount } = manager;
  return getActionKeys(manager).map((key) => {
    const { label, path, body, title, description, done, variant, textInput } = ACTIONS[key];
    return (
      <ActionButton
        key={key}
        id={userId}
        label={label}
        subject={businessName}
        title={title(businessName)}
        description={key === "deactivate" ? getOpenBookingsText(openBookingCount) + description : description}
        path={`/managers/${userId}/${path}`}
        body={body}
        doneMessage={done(businessName)}
        variant={variant}
        textInput={textInput}
        onChanged={onChanged}
      />
    );
  });
}
