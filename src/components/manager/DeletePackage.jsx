"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

const ARCHIVED_MESSAGE = "This package has bookings, so it was archived. Old bookings are unchanged.";

/** The server decides between deleting and archiving, because a booking can arrive meanwhile. */
export function DeletePackage({ item, onDeleted }) {
  const [isOpen, setIsOpen] = useState(false);

  async function handleConfirm() {
    const { data } = await apiFetch(`/packages/${item.id}`, { method: "DELETE" });
    toast.success(data.result === "archived" ? ARCHIVED_MESSAGE : `${item.name} is deleted.`);
    onDeleted();
  }

  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)} aria-label={`Delete ${item.name}`}>
        Delete
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={`Delete ${item.name}?`}
        description={
          item.bookingCount > 0
            ? "It has bookings, so it is archived. Customers cannot find it any more, and old bookings stay unchanged."
            : "Customers cannot find it any more. You cannot undo this."
        }
        confirmLabel="Delete"
        onConfirm={handleConfirm}
      />
    </>
  );
}
