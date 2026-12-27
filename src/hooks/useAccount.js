"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/apiToken";
import { authClient } from "@/lib/authClient";

/** The session user for client components. For looks only: the server decides what a user may do. */
export function useAccount() {
  const router = useRouter();
  const { data, isPending, refetch } = authClient.useSession();

  async function logout() {
    const { error } = await authClient.signOut().catch((cause) => ({ error: cause }));
    if (error) {
      toast.error("We could not log you out. Please try again.");
      return;
    }
    clearApiToken();
    toast.success("You are logged out.");
    router.replace("/");
    router.refresh();
  }

  return { user: data?.user ?? null, isLoading: isPending, logout, refresh: refetch };
}
