import { Button } from "@/components/ui/button";

/** For a completed booking whose last try to pay did not end with a payment. */
export function PaymentNotice({ payment, isChecking, onCheck }) {
  if (payment?.status === "failed") {
    return (
      <p role="status" className="rounded-xl bg-muted p-5">
        Your last payment was not completed, and no money was taken. You can pay again.
      </p>
    );
  }
  if (payment?.status !== "pending") return null;

  return (
    <div role="status" className="flex flex-col gap-4 rounded-xl bg-muted p-5 sm:flex-row sm:items-center">
      <p className="flex-1">You started a payment, but we have no result yet. Already paid? Check again.</p>
      <Button variant="outline" isLoading={isChecking} onClick={onCheck}>
        Check again
      </Button>
    </div>
  );
}
