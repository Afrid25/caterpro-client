"use client";

import { useRef, useState } from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@/components/ui/button";
import { FieldError } from "./FormField";

/**
 * Asks before an important action. `onConfirm` may be async: the dialog stays open
 * until it finishes, and shows the message if it fails.
 */
export function ConfirmDialog({
  isOpen,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  confirmVariant = "destructive",
  onConfirm,
  children,
}) {
  const cancelRef = useRef(null);
  // State updates a moment later, so a fast second click needs this check.
  const isBusyRef = useRef(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");

  function handleOpenChange(isNextOpen) {
    if (isBusyRef.current) return;
    setError("");
    onOpenChange(isNextOpen);
  }

  async function handleConfirm() {
    if (isBusyRef.current) return;
    isBusyRef.current = true;
    setIsBusy(true);
    setError("");
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (failure) {
      setError(failure.message);
    } finally {
      isBusyRef.current = false;
      setIsBusy(false);
    }
  }

  return (
    <AlertDialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <AlertDialog.Popup
          initialFocus={cancelRef}
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-background p-6 shadow-lg outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          <AlertDialog.Title className="text-lg font-semibold">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-muted-foreground">
            {description}
          </AlertDialog.Description>
          {children && <div className="mt-4">{children}</div>}
          <FieldError message={error} />
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <AlertDialog.Close ref={cancelRef} disabled={isBusy} render={<Button variant="outline" />}>
              {cancelLabel}
            </AlertDialog.Close>
            <Button variant={confirmVariant} isLoading={isBusy} onClick={handleConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
