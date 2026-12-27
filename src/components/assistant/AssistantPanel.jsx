"use client";

import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { saveDraft } from "./chatDraft";
import { ChatInput } from "./ChatInput";
import { ChatStart } from "./ChatStart";
import { LoginNotice } from "./LoginNotice";
import { MessageList } from "./MessageList";
import { useKeyboardSafeHeight } from "./useKeyboardSafeHeight";

const SHOW_LEFT_FROM = 5;

function MessagesLeft({ usage }) {
  const left = usage ? Math.max(usage.limit - usage.used, 0) : null;
  if (left === null || left > SHOW_LEFT_FROM) return null;
  return (
    <p role="status" className="mb-2 text-sm text-muted-foreground">
      {left} of {usage.limit} messages left today
    </p>
  );
}

/** A side panel on desktop, the whole screen on phones. */
export function AssistantPanel({ user, chat, draft, onDraftChange, isOpen, onOpenChange }) {
  const [needsLogin, setNeedsLogin] = useState(false);
  const height = useKeyboardSafeHeight();
  // For the first message. After that each answer brings the new count.
  const { data: firstUsage } = useApi(user ? "/assistant/usage" : null);
  const inputRef = useRef(null);
  const hasStarted = chat.messages.length > 0 || chat.pendingText !== null;

  function handleSend(text, needs) {
    if (!user) {
      onDraftChange(text);
      saveDraft(text);
      setNeedsLogin(true);
      return;
    }
    onDraftChange("");
    chat.send(text, needs);
  }

  function handlePickExample(text) {
    onDraftChange(text);
    inputRef.current?.focus();
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          style={{ "--chat-height": height }}
          // On a touch screen the keyboard would cover the start of the chat.
          initialFocus={() => (window.matchMedia("(pointer: fine)").matches ? inputRef.current : true)}
          className="fixed top-0 right-0 z-50 flex h-(--chat-height) w-full flex-col bg-background outline-none transition-transform duration-300 ease-out data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none md:h-dvh md:w-[26rem] md:border-l"
        >
          <div className="flex items-center justify-between border-b pt-[calc(0.5rem+env(safe-area-inset-top))] pr-2 pb-2 pl-4">
            <Dialog.Title className="text-lg font-semibold">CaterPro Assistant</Dialog.Title>
            <Dialog.Close aria-label="Close" className={buttonVariants({ variant: "ghost", size: "icon" })}>
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain p-4">
            {hasStarted ? (
              <MessageList chat={chat} onClose={() => onOpenChange(false)} />
            ) : (
              <ChatStart onPickExample={handlePickExample} onSend={handleSend} />
            )}
          </div>
          <div className="border-t p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {needsLogin && <LoginNotice onClose={() => onOpenChange(false)} />}
            <MessagesLeft usage={chat.usage ?? firstUsage} />
            <ChatInput
              inputRef={inputRef}
              text={draft}
              onTextChange={onDraftChange}
              onSend={handleSend}
              isDisabled={chat.isSending}
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
