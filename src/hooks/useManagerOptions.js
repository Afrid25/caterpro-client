"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const PAGE_SIZE = 50;

async function loadManagers(signal, page = 1) {
  const query = new URLSearchParams({ status: "approved", limit: PAGE_SIZE, page });
  const { data, meta } = await apiFetch(`/managers?${query}`, { signal });
  return page < meta.totalPages ? [...data, ...(await loadManagers(signal, page + 1))] : data;
}

/** Every approved manager as `{ value, label }`, for a filter. Without an answer the filter stays empty. */
export function useManagerOptions() {
  const [options, setOptions] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    loadManagers(controller.signal)
      .then((managers) => {
        if (controller.signal.aborted) return;
        const found = managers.map(({ userId, businessName }) => ({ value: userId, label: businessName }));
        setOptions(found.toSorted((a, b) => a.label.localeCompare(b.label)));
      })
      .catch((error) => {
        // The list below shows its own error. A missing filter must not hide it.
        if (!controller.signal.aborted) console.error("Loading the caterers failed", error);
      });
    return () => controller.abort();
  }, []);

  return options;
}
