import { MessageCircle } from "lucide-react";
import { cn } from "cn";

/** Sits above the tab bar on phones. */
export function AssistantButton({ onClick, isHiddenOnPhone }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label="CaterPro Assistant"
      className={cn(
        "fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(var(--spacing-tab-bar)+1rem)] z-30 flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:right-[calc(1.5rem+env(safe-area-inset-right))] md:bottom-6",
        isHiddenOnPhone && "hidden md:flex"
      )}
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </button>
  );
}
