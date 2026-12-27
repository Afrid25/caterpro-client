"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const EMPTY = { path: null, attempt: 0, data: null, meta: null, error: null };

/** Loads a private path. Pass `null` to wait. `refetch` keeps the old data on screen. */
export function useApi(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(EMPTY);

  useEffect(() => {
    if (!path) return undefined;
    const controller = new AbortController();
    const finish = (answer) => {
      // The path changed while this call was running, so its answer is old.
      if (controller.signal.aborted) return;
      setResult({ ...EMPTY, path, attempt, ...answer });
    };
    apiFetch(path, { signal: controller.signal }).then(finish, (error) => finish({ error }));
    return () => controller.abort();
  }, [path, attempt]);

  const refetch = useCallback(() => setAttempt((current) => current + 1), []);
  const { data, meta, error } = result.path === path ? result : EMPTY;
  const isLoading = Boolean(path) && (result.path !== path || result.attempt !== attempt);

  return { data, meta, error, isLoading, refetch };
}
