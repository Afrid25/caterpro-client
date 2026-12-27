"use client";

import { useEffect, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { MessagePage } from "./MessagePage";

/** For an `error.js` file. Visitors never see the details of the error. */
export function ErrorPage({ error, retry }) {
  const [isRetrying, startRetry] = useTransition();

  useEffect(() => {
    if (process.env.NODE_ENV === "development") console.error(error);
  }, [error]);

  return (
    <MessagePage
      title="Something went wrong"
      actions={
        <Button onClick={() => startRetry(() => retry())} isLoading={isRetrying}>
          Try again
        </Button>
      }
    >
      <p>We could not open this page. Please try again in a moment.</p>
    </MessagePage>
  );
}
