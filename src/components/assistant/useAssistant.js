"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";

const MAX_HISTORY = 6;
const MAX_HISTORY_TEXT = 1000;

const toHistory = (messages) =>
  messages.slice(-MAX_HISTORY).map(({ from, text }) => ({ from, text: text.slice(0, MAX_HISTORY_TEXT) }));

/** One chat. It lives in memory only, so a refresh or a logout starts a new one. */
export function useAssistant() {
  // Answered messages only. The one on its way, or the one that failed, is `pending`.
  const [messages, setMessages] = useState([]);
  const [needs, setNeeds] = useState({});
  const [pending, setPending] = useState(null);
  const [error, setError] = useState(null);
  const [usage, setUsage] = useState(null);

  async function send(text, sentNeeds = needs) {
    setPending({ text, needs: sentNeeds });
    setError(null);
    try {
      const { data } = await apiFetch("/assistant/messages", {
        method: "POST",
        body: { message: text, needs: sentNeeds, history: toHistory(messages) },
      });
      setMessages([
        ...messages,
        { id: messages.length, from: "user", text },
        { id: messages.length + 1, from: "assistant", text: data.reply, suggestions: data.suggestions, needs: data.needs },
      ]);
      // The server read them from the text, and the next message needs them.
      setNeeds(data.needs);
      setUsage(data.usage);
      setPending(null);
    } catch (cause) {
      setError(cause);
    }
  }

  return {
    messages,
    usage,
    pendingText: pending?.text ?? null,
    isSending: Boolean(pending) && !error,
    error,
    send,
    retry: () => send(pending.text, pending.needs),
  };
}
