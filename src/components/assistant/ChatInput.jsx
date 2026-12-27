import { SendHorizontal } from "lucide-react";
import { cn } from "cn";
import { controlStyles } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";

const MAX_LENGTH = 500;
const SHOW_COUNTER_FROM = 400;

/** Enter sends on a keyboard, Shift and Enter makes a new line. */
export function ChatInput({ inputRef, text, onTextChange, onSend, isDisabled }) {
  const { length } = text.trim();
  const isTooLong = length > MAX_LENGTH;
  const canSend = length > 0 && !isTooLong && !isDisabled;

  function handleSubmit(event) {
    event.preventDefault();
    if (canSend) onSend(text.trim());
  }

  function handleKeyDown(event) {
    // While a Bangla keyboard builds a letter, Enter belongs to it.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) handleSubmit(event);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-end gap-2">
        <label htmlFor="assistant-message" className="sr-only">
          Your message
        </label>
        <textarea
          ref={inputRef}
          id="assistant-message"
          rows={2}
          value={text}
          disabled={isDisabled}
          placeholder="Event, guests and budget"
          aria-invalid={isTooLong || undefined}
          aria-describedby="assistant-counter"
          onChange={(event) => onTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className={cn(controlStyles, "max-h-32 resize-none py-2.5 [field-sizing:content]")}
        />
        <Button type="submit" size="icon" aria-label="Send" disabled={!canSend}>
          <SendHorizontal aria-hidden="true" className="size-5" />
        </Button>
      </div>
      <p
        id="assistant-counter"
        className={cn("mt-1 text-sm text-muted-foreground", isTooLong && "font-medium text-destructive")}
      >
        {length >= SHOW_COUNTER_FROM && `${length} of ${MAX_LENGTH} characters`}
      </p>
    </form>
  );
}
