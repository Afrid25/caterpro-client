"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatTaka } from "@/lib/format";

/**
 * Opens Stripe's page. The dialog stays busy until this page is gone. The Back button can bring the page
 * back exactly as it was left: `pageshow` runs then, and the dialog can close.
 */
function goToStripe(url) {
  return new Promise((resolve) => {
    window.addEventListener("pageshow", resolve, { once: true });
    window.location.assign(url);
  });
}

/** Pays one completed booking. The server reads the amount from its own records, never from here. */
export function PayButton({ booking, isDisabled = false, onChanged }) {
  const [isOpen, setIsOpen] = useState(false);
  const { id, package: item, guests, total } = booking;

  async function handleConfirm() {
    try {
      const { data } = await apiFetch("/payments/checkout", { method: "POST", body: { bookingId: id } });
      if (data.url) return await goToStripe(data.url);
      toast.success("This booking is already paid.");
    } catch (error) {
      // The booking changed on the server. Show its real state instead of an old button.
      if (error.code !== "NOT_PAYABLE") throw error;
      toast.error(error.message);
    }
    onChanged();
  }

  return (
    <>
      <Button disabled={isDisabled} onClick={() => setIsOpen(true)} aria-label={`Pay for ${item.name}`}>
        Pay {formatTaka(total)}
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={`Pay ${formatTaka(total)}?`}
        description={`${item.name} for ${guests} guests. This is the full price.`}
        confirmLabel="Continue to payment"
        cancelLabel="Not now"
        confirmVariant="default"
        onConfirm={handleConfirm}
      >
        <p>The secure page of Stripe opens next. You enter your card there, not on CaterPro.</p>
      </ConfirmDialog>
    </>
  );
}
