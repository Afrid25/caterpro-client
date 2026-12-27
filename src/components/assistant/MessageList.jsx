"use client";

import { useEffect, useRef } from "react";
import { cn } from "cn";
import { ChatError } from "./ChatError";
import { SuggestionCard } from "./SuggestionCard";

// React shows `text` as plain text, so HTML in an answer stays harmless letters.
function Bubble({ from, children }) {
  const isUser = from === "user";
  return (
    <p
      className={cn(
        "w-fit max-w-[88%] rounded-xl px-3 py-2 break-words whitespace-pre-line",
        isUser ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"
      )}
    >
      <span className="sr-only">{isUser ? "You: " : "Assistant: "}</span>
      {children}
    </p>
  );
}

function Typing() {
  return (
    <div role="status" className="flex w-fit items-center gap-3 rounded-xl bg-muted px-3 py-2 text-muted-foreground">
      <span aria-hidden="true" className="flex gap-1">
        {["0ms", "150ms", "300ms"].map((animationDelay) => (
          <span
            key={animationDelay}
            style={{ animationDelay }}
            className="size-2 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
          />
        ))}
      </span>
      Looking through packages
    </div>
  );
}

export function MessageList({ chat, onClose }) {
  const { messages, pendingText, isSending, error, retry } = chat;
  const newestRef = useRef(null);

  // The question goes to the top, so a long answer is read from its start.
  useEffect(() => {
    newestRef.current?.scrollIntoView({ block: "start" });
  }, [messages.length, pendingText, error]);

  const lastQuestion = messages.length - 2;

  return (
    <div className="grid gap-4">
      <ul aria-live="polite" className="grid gap-4">
        {messages.map((message, index) => (
          <li key={message.id} ref={pendingText === null && index === lastQuestion ? newestRef : null} className="grid scroll-mt-4 gap-3">
            <Bubble from={message.from}>{message.text}</Bubble>
            {message.suggestions?.map((suggestion) => (
              <SuggestionCard
                key={suggestion.package.id}
                suggestion={suggestion}
                guests={message.needs.guests}
                onOpen={onClose}
              />
            ))}
          </li>
        ))}
      </ul>
      {pendingText !== null && (
        <div ref={newestRef} className="grid scroll-mt-4 gap-4">
          <Bubble from="user">{pendingText}</Bubble>
          {isSending && <Typing />}
          {error && <ChatError error={error} onRetry={retry} onClose={onClose} />}
        </div>
      )}
    </div>
  );
}
