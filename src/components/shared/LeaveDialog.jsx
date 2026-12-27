import { ConfirmDialog } from "./ConfirmDialog";

/** Asks before unsaved changes are lost. `guard` comes from `useLeaveGuard`. */
export function LeaveDialog({ guard, description }) {
  return (
    <ConfirmDialog
      isOpen={guard.leaveTo !== null}
      onOpenChange={(isOpen) => !isOpen && guard.stay()}
      title="Leave without saving?"
      description={description}
      confirmLabel="Leave"
      cancelLabel="Stay"
      onConfirm={guard.leave}
    />
  );
}
