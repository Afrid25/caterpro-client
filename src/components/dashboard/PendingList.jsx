"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MANAGERS_PATH, managersList } from "@/components/admin/managerTabs";
import { REQUESTS_PATH, requestsList } from "@/components/manager/requestsList";
import { useAccount } from "@/hooks/useAccount";
import { useApi } from "@/hooks/useApi";

// The first tab of these lists holds what waits for an answer. Its `meta.total` is the number in the sidebar.
const PENDING_LISTS = {
  manager: { href: REQUESTS_PATH, list: requestsList },
  admin: { href: MANAGERS_PATH, list: managersList },
};

const PendingListContext = createContext({ href: null, apiPath: null, answer: null, refresh: () => {} });

function getFirstPagePath(list) {
  return list.getApiPath(list.readView(new URLSearchParams()));
}

/** Loads the first page of the waiting requests or applications once, for the sidebar and for the list itself. */
export function PendingListProvider({ children }) {
  const { user } = useAccount();
  const pending = PENDING_LISTS[user?.role];
  const apiPath = pending ? getFirstPagePath(pending.list) : null;
  // The part after # is never sent. It keeps the lists of two accounts in one browser apart.
  const answer = useApi(apiPath && `${apiPath}#${user.id}`);
  const { data, error, refetch } = answer;

  // The first load is already running then. Asking again would only send it twice.
  const isLoaded = useRef(false);
  useEffect(() => {
    isLoaded.current = Boolean(data || error);
  }, [data, error]);
  const refresh = useCallback(() => {
    if (isLoaded.current) refetch();
  }, [refetch]);

  return (
    <PendingListContext value={{ href: pending?.href ?? null, apiPath, answer, refresh }}>{children}</PendingListContext>
  );
}

/** Call this after a change that can move something out of the waiting list. */
export function usePendingRefresh() {
  return useContext(PendingListContext).refresh;
}

/** `{ href, count }`: the link that gets the number. Loads again on every new page and when the window gets focus. */
export function usePendingCount() {
  const { href, answer, refresh } = useContext(PendingListContext);
  const pathname = usePathname();

  useEffect(() => {
    refresh();
  }, [pathname, refresh]);

  useEffect(() => {
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [refresh]);

  return { href, count: answer?.meta?.total ?? 0 };
}

/** `useApi` for a list. The waiting list uses the answer that the sidebar already has, and brings it up to date. */
export function useListApi(apiPath) {
  const pending = useContext(PendingListContext);
  const isShared = Boolean(apiPath) && pending.apiPath === apiPath;
  const ownAnswer = useApi(isShared ? null : apiPath);
  const { refresh } = pending;

  useEffect(() => {
    if (isShared) refresh();
  }, [isShared, refresh]);

  return isShared ? pending.answer : ownAnswer;
}
