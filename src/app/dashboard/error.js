"use client";

import { useTransition } from "react";
import { ErrorState } from "@/components/shared/ErrorState";

const ERROR = { message: "We could not open this page. You are still logged in. Please try again." };

export default function DashboardError({ retry }) {
  const [isRetrying, startRetry] = useTransition();

  return (
    <div className="page-x py-14">
      <ErrorState error={ERROR} onRetry={() => startRetry(() => retry())} isRetrying={isRetrying} />
    </div>
  );
}
