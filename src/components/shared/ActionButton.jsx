"use client";

import { useState } from "react";
import { toast } from "sonner";
import { usePendingRefresh } from "@/components/dashboard/PendingList";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { ConfirmDialog } from "./ConfirmDialog";
import { FormField } from "./FormField";

/** The text box of a rejection. */
export const REASON_INPUT = { name: "reason", label: "Reason", minLength: 5, maxLength: 300 };

function readText(text, { minLength }) {
  const trimmed = text.trim();
  if (trimmed.length < minLength) throw new Error(`Write at least ${minLength} characters.`);
  return trimmed;
}

/**
 * A button that asks first, then sends `body` to `path`. With `textInput` the dialog has a text box:
 * `{ name, label, minLength, maxLength }`, and the text is sent as `name`. `children` is extra text in the dialog, such as a warning.
 * `onChanged` must load the record again. It also runs when someone else changed it first.
 */
export function ActionButton({
  id,
  label,
  subject,
  title,
  description,
  path,
  method = "PATCH",
  body,
  doneMessage,
  variant = "default",
  textInput,
  isDisabled = false,
  onChanged,
  className,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const refreshPending = usePendingRefresh();

  async function handleConfirm() {
    const sentBody = textInput ? { ...body, [textInput.name]: readText(text, textInput) } : body;
    try {
      await apiFetch(path, { method, body: sentBody });
      toast.success(doneMessage);
    } catch (error) {
      // Someone else was faster. Show the current state instead of an old dialog.
      if (error.code !== "STATE_CHANGED") throw error;
      toast.error(error.message);
    }
    setText("");
    refreshPending();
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
        {textInput && (
          <FormField
            as="textarea"
            id={`${textInput.name}-${id}`}
            label={textInput.label}
            maxLength={textInput.maxLength}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        )}
      </ConfirmDialog>
    </>
  );
}
