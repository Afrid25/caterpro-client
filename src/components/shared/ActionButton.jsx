"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { ConfirmDialog } from "./ConfirmDialog";
import { FormField } from "./FormField";

const MIN_REASON_LENGTH = 5;
const MAX_REASON_LENGTH = 300;

function readReason(text) {
  const reason = text.trim();
  if (reason.length < MIN_REASON_LENGTH) {
    throw new Error(`Write a reason of at least ${MIN_REASON_LENGTH} characters.`);
  }
  return reason;
}

/**
 * A button that asks first, then sends a PATCH to `path`. With `needsReason` the dialog has a text box,
 * and the text is sent as `reason`. `children` is extra text in the dialog, such as a warning.
 * `onChanged` must load the record again. It also runs when someone else changed it first.
 */
export function ActionButton({
  id,
  label,
  subject,
  title,
  description,
  path,
  body,
  doneMessage,
  variant = "default",
  needsReason = false,
  isDisabled = false,
  onChanged,
  className,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("");

  async function handleConfirm() {
    const sentBody = needsReason ? { reason: readReason(reason) } : body;
    try {
      await apiFetch(path, { method: "PATCH", body: sentBody });
      toast.success(doneMessage);
    } catch (error) {
      // Someone else was faster. Show the current state instead of an old dialog.
      if (error.code !== "STATE_CHANGED") throw error;
      toast.error(error.message);
    }
    onChanged();
  }

  return (
    <>
      <Button
        variant={variant}
        disabled={isDisabled}
        onClick={() => setIsOpen(true)}
        aria-label={subject ? `${label}: ${subject}` : undefined}
        className={className}
      >
        {label}
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={title}
        description={description}
        confirmLabel={label}
        cancelLabel="Go back"
        confirmVariant={variant}
        onConfirm={handleConfirm}
      >
        {children}
        {needsReason && (
          <FormField
            as="textarea"
            id={`reason-${id}`}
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
