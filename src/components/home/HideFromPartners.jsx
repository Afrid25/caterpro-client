"use client";

import { useAccount } from "@/hooks/useAccount";

const PARTNER_ROLES = ["manager", "admin"];

/** Hides the partner invitation from people who already work on the platform. */
export function HideFromPartners({ children }) {
  const { user } = useAccount();
  return PARTNER_ROLES.includes(user?.role) ? null : children;
}
