"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useAccount } from "@/hooks/useAccount";
import { AssistantButton } from "./AssistantButton";
import { useAssistantPanel } from "./AssistantProvider";
import { clearDraft, readDraft } from "./chatDraft";
import { useAssistant } from "./useAssistant";

// Loaded when it is first opened. Most visits never need it.
const AssistantPanel = dynamic(() => import("./AssistantPanel").then((module) => module.AssistantPanel), { ssr: false });

const HIDDEN_ON = /^\/(?:login|register|dashboard\/(?:manager|admin))(?:\/|$)/;
// These pages have a bar with the Book or Send button at the bottom of a phone.
const HAS_ACTION_BAR = /^\/packages\/[^/]+/;

function AssistantChat({ user, pathname }) {
  const { isOpen, setIsOpen } = useAssistantPanel();
  const [wasOpened, setWasOpened] = useState(false);
  // Written before the login. It waits here, and is not sent by itself.
  const [draft, setDraft] = useState(() => (user ? readDraft() : ""));
  const [hadDraft] = useState(Boolean(draft));
  const chat = useAssistant();

  useEffect(() => {
    if (!hadDraft) return;
    clearDraft();
    setIsOpen(true);
  }, [hadDraft, setIsOpen]);

  if (isOpen && !wasOpened) setWasOpened(true);

  return (
    <>
      <AssistantButton onClick={() => setIsOpen(true)} isHiddenOnPhone={HAS_ACTION_BAR.test(pathname)} />
      {wasOpened && (
        <AssistantPanel
          user={user}
          chat={chat}
          draft={draft}
          onDraftChange={setDraft}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
        />
      )}
    </>
  );
}

export function AssistantDock() {
  const pathname = usePathname();
  const { user } = useAccount();

  if (HIDDEN_ON.test(pathname)) return null;
  // Another user, or a logout, starts an empty chat.
  return <AssistantChat key={user?.id ?? "visitor"} user={user} pathname={pathname} />;
}
