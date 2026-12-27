"use client";

import { useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";

// Trying again cannot change these answers.
const FINAL_STATUSES = [403, 404];

function LoginLink() {
  const pathname = usePathname();
  return (
    <Link
      href={{ pathname: "/login", query: { returnTo: pathname } }}
      className={buttonVariants()}
    >
      Log in again
    </Link>
  );
}

/** Without `onRetry`, Retry asks the server for the page again. */
function RetryButton({ onRetry, isRetrying }) {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();

  return (
    <Button
      variant="outline"
      isLoading={isRetrying || isRefreshing}
      onClick={onRetry ?? (() => startRefresh(() => router.refresh()))}
    >
      Retry
    </Button>
  );
}

/** Shows an error from `useApi`, `apiFetch` or `serverGet`. */
export function ErrorState({ error, title, onRetry, isRetrying = false, className }) {
  const canRetry = !error.isSessionExpired && !FINAL_STATUSES.includes(error.status);

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-4 rounded-xl bg-destructive/8 p-5 sm:flex-row sm:items-center md:p-6",
        className
      )}
    >
      <CircleAlert aria-hidden="true" className="size-6 shrink-0 text-destructive" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <p className="break-words">{error.message}</p>
      </div>
      {error.isSessionExpired && <LoginLink />}
      {canRetry && <RetryButton onRetry={onRetry} isRetrying={isRetrying} />}
    </div>
  );
}
