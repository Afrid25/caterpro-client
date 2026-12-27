"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

const MIN_REASON_LENGTH = 5;
const MAX_REASON_LENGTH = 300;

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
    needsReason: true,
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

function readReason(text) {
  const reason = text.trim();
  if (reason.length < MIN_REASON_LENGTH) {
    throw new Error(`Write a reason of at least ${MIN_REASON_LENGTH} characters.`);
  }
  return reason;
}

function ActionButton({ manager, action, onChanged }) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("");
  const { userId, businessName } = manager;

  async function handleConfirm() {
    const body = action.needsReason ? { reason: readReason(reason) } : action.body;
    try {
      await apiFetch(`/managers/${userId}/${action.path}`, { method: "PATCH", body });
      toast.success(action.done(businessName));
    } catch (error) {
      // Someone else decided first. Show the current state instead of an old dialog.
      if (error.code !== "STATE_CHANGED") throw error;
      toast.error(error.message);
    }
    onChanged();
  }

  return (
    <>
      <Button variant={action.variant} onClick={() => setIsOpen(true)} aria-label={`${action.label} ${businessName}`}>
        {action.label}
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={action.title(businessName)}
        description={action.description}
        confirmLabel={action.label}
        confirmVariant={action.variant}
        onConfirm={handleConfirm}
      >
        {action.needsReason && (
          <FormField
            as="textarea"
            id={`reason-${userId}`}
            label="Reason"
            maxLength={MAX_REASON_LENGTH}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          />
        )}
      </ConfirmDialog>
    </>
  );
}

/** The buttons that fit the state of this manager or application. `onChanged` loads it again. */
export function ManagerActions({ manager, onChanged }) {
  return getActionKeys(manager).map((key) => (
    <ActionButton key={key} manager={manager} action={ACTIONS[key]} onChanged={onChanged} />
  ));
}
