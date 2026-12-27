"use client";

import { createContext, useContext, useRef, useState } from "react";
import { toast } from "sonner";
import { useAccount } from "@/hooks/useAccount";
import { useApi } from "@/hooks/useApi";
import { apiFetch } from "@/lib/api";

const WishlistContext = createContext(null);

/** `{ items, error, isLoading, refetch, isSaved(id), toggle(id) }` of the customer who is logged in. */
export function useWishlist() {
  return useContext(WishlistContext);
}

/** Loads the wishlist once, so all hearts on a page share it. Only customers have one. */
export function WishlistProvider({ children }) {
  const { user } = useAccount();
  // The part after # is never sent. It keeps the lists of two accounts in one browser apart.
  const path = user?.role === "customer" ? `/wishlist#${user.id}` : null;
  const { data, error, isLoading, refetch } = useApi(path);
  const [changes, setChanges] = useState({});
  const busyIds = useRef(new Set());

  const getKey = (id) => `${path} ${id}`;
  const isSaved = (id) => changes[getKey(id)] ?? data?.some((item) => item.id === id) ?? false;
  const setSaved = (id, value) => setChanges((current) => ({ ...current, [getKey(id)]: value }));

  /** The heart changes at once and goes back if the call fails. */
  async function toggle(id) {
    if (busyIds.current.has(id)) return;
    busyIds.current.add(id);
    const wasSaved = isSaved(id);
    setSaved(id, !wasSaved);
    try {
      await apiFetch(`/wishlist/${id}`, { method: wasSaved ? "DELETE" : "PUT" });
      refetch();
    } catch (cause) {
      setSaved(id, wasSaved);
      toast.error(cause.message);
    } finally {
      busyIds.current.delete(id);
    }
  }

  return (
    <WishlistContext value={{ items: data, error, isLoading, refetch, isSaved, toggle }}>{children}</WishlistContext>
  );
}
