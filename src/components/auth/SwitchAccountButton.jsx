"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";

/** Logs out and opens the login page, which leads back to `returnTo`. */
export function SwitchAccountButton({ returnTo }) {
  const { switchAccount } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    const isDone = await switchAccount(returnTo);
    // On success the button stays busy until the login page opens.
    if (!isDone) setIsLoading(false);
  }

  return (
    <Button variant="outline" onClick={handleClick} isLoading={isLoading}>
      Use another account
    </Button>
  );
}
