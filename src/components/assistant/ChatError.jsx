import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { LoginNotice } from "./LoginNotice";

// Sending the same text again cannot help with these.
const FINAL_STATUSES = [400, 403, 429];

/** `error.message` comes from the server, for example when the daily limit is reached. */
export function ChatError({ error, onRetry, onClose }) {
  if (error.isSessionExpired) return <LoginNotice onClose={onClose} />;

  return (
    <div role="alert" className="grid gap-3 rounded-xl border p-3">
      <p className="flex items-start gap-2">
        <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0 text-destructive" />
        {error.message}
      </p>
      <div className="flex flex-wrap gap-2">
        {!FINAL_STATUSES.includes(error.status) && <Button onClick={onRetry}>Try again</Button>}
        <Link href="/packages" onClick={onClose} className={buttonVariants({ variant: "outline" })}>
          See all packages
        </Link>
      </div>
    </div>
  );
}
