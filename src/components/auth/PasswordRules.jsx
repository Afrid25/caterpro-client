import { Check, Circle } from "lucide-react";
import { cn } from "cn";
import { PASSWORD_RULES } from "@/lib/schemas/auth";

export function PasswordRules({ id, value }) {
  return (
    <ul id={id} className="mt-3 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
      {PASSWORD_RULES.map(({ label, test }) => {
        const isMet = test(value);
        const Icon = isMet ? Check : Circle;
        return (
          <li key={label} className={cn("flex items-center gap-2", !isMet && "text-muted-foreground")}>
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
            <span className="sr-only">{isMet ? "(done)" : "(not yet)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
