"use client";

import { Search } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { MAX_SEARCH_LENGTH } from "@/lib/constants";
import { controlStyles } from "./FormField";

/** Searches on Enter or the button. Give it `key={value}` when the address can change it. */
export function SearchInput({ id, label, placeholder, defaultValue = "", onSearch, className }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(String(new FormData(event.currentTarget).get("search")).trim());
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn("flex gap-2", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name="search"
        type="search"
        enterKeyHint="search"
        maxLength={MAX_SEARCH_LENGTH}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={cn(controlStyles, "h-11 lg:pointer-fine:h-10")}
      />
      <Button type="submit" size="icon" variant="outline" aria-label="Search">
        <Search aria-hidden="true" />
      </Button>
    </form>
  );
}
