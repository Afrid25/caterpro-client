"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "cn";
import { controlStyles } from "@/components/shared/FormField";
import { MAX_SEARCH_LENGTH } from "@/lib/constants";

const TYPING_PAUSE_MS = 400;

/** Searches after a short pause in typing. `value` is the search in the address. */
export function SearchBox({ value, onSearch }) {
  const [text, setText] = useState(value);
  const [sent, setSent] = useState(value);
  const [lastValue, setLastValue] = useState(value);

  // The address changed. If this box did not ask for it, Back or "Clear filters" did.
  if (value !== lastValue) {
    setLastValue(value);
    if (value !== sent) {
      setSent(value);
      setText(value);
    }
  }

  const search = useEffectEvent((next) => {
    setSent(next);
    onSearch(next);
  });

  useEffect(() => {
    const next = text.trim();
    if (next === sent) return undefined;
    const timer = setTimeout(() => search(next), TYPING_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [text, sent]);

  return (
    <div role="search" className="relative min-w-0 flex-1">
      <label htmlFor="package-search" className="sr-only">
        Search packages by name
      </label>
      <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
      <input
        id="package-search"
        type="search"
        enterKeyHint="search"
        maxLength={MAX_SEARCH_LENGTH}
        placeholder="Search by package name"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={cn(controlStyles, "h-11 pl-10")}
      />
    </div>
  );
}
