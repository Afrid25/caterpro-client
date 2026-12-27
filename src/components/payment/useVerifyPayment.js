"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const AUTO_TRIES = 3;
const WAIT_MS = 3000;

/** No answer, or our server could not reach Stripe. This says nothing about the payment. */
function isTemporary(error) {
  return error.status === 0 || error.status >= 500;
}

function getStatus({ data, error }) {
  if (data) return data.status;
  if (error.isSessionExpired) return "logged_out";
  return isTemporary(error) ? "unknown" : "not_matched";
}

/**
 * Asks our server to check the payment with Stripe. Asking twice is safe.
 * `status`: checking, paid, pending, failed, refunded, unknown, not_matched or logged_out.
 */
export function useVerifyPayment(sessionId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ status: "checking", payment: null, attempt: -1 });

  useEffect(() => {
    if (!sessionId) return undefined;
    const controller = new AbortController();
    let timer;

    const finish = (answer) => {
      if (controller.signal.aborted) return;
      const status = getStatus(answer);
      setResult({ status, payment: answer.data?.payment ?? null, attempt });
      if (["pending", "unknown"].includes(status) && attempt < AUTO_TRIES) {
        timer = setTimeout(() => setAttempt(attempt + 1), WAIT_MS);
      }
    };
    apiFetch("/payments/verify", { method: "POST", body: { sessionId }, signal: controller.signal })
      .then(finish, (error) => finish({ error }));

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [sessionId, attempt]);

  if (!sessionId) return { status: "not_matched", payment: null, isChecking: false };
  return {
    status: result.status,
    payment: result.payment,
    isChecking: result.attempt !== attempt,
    checkAgain: () => setAttempt((current) => current + 1),
  };
}
