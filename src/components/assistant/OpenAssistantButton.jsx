"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAssistantPanel } from "./AssistantProvider";

/** Opens the chat from a page or a menu. `onOpen` can close the menu first. */
export function OpenAssistantButton({ variant = "outline", className, onOpen, children = "Ask the assistant" }) {
  const { setIsOpen } = useAssistantPanel();

  function handleClick() {
    onOpen?.();
    setIsOpen(true);
  }

  return (
    <Button variant={variant} onClick={handleClick} aria-haspopup="dialog" className={className}>
      <MessageCircle aria-hidden="true" />
      {children}
    </Button>
  );
}
