"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/apiToken";
import { authClient } from "@/lib/authClient";
import { withReturnPath } from "@/lib/returnPath";

/** The session user for client components. For looks only: the server decides what a user may do. */
export function useAccount() {
  const router = useRouter();
  const { data, isPending, refetch } = authClient.useSession();

  /** Ends the session and opens `nextPath`. Gives false when that failed. */
  async function endSession(nextPath, message) {
    const { error } = await authClient.signOut().catch((cause) => ({ error: cause }));
    if (error) {
      toast.error("We could not log you out. Please try again.");
      return false;
    }
    clearApiToken();
    toast.success(message);
    router.replace(nextPath);
    router.refresh();
    return true;
  }

  const logout = () => endSession("/", "You are logged out.");
  const switchAccount = (returnTo) =>
    endSession(withReturnPath("/login", returnTo), "You are logged out. Log in with the other account.");

  return { user: data?.user ?? null, isLoading: isPending, logout, switchAccount, refresh: refetch };
}
