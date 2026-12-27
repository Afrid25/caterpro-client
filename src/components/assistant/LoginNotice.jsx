"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { withReturnPath } from "@/lib/returnPath";

/** Shown when a visitor presses Send. The text is kept, and waits in the chat after the login. */
export function LoginNotice({ onClose }) {
  const router = useRouter();

  function handleLogin() {
    const { pathname, search } = window.location;
    onClose();
    router.push(withReturnPath("/login", `${pathname}${search}`));
  }

  return (
    <div role="status" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted p-3">
      <p className="min-w-0 flex-1">Log in to send your message. We keep the text for you.</p>
      <Button onClick={handleLogin}>Log in</Button>
    </div>
  );
}
