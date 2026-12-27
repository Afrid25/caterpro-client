"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "cn";
import { FieldError, controlStyles } from "@/components/shared/FormField";

/** Password input with a show and hide button. `describedBy` links extra help, such as the rules. */
export function PasswordField({ id, label, error, describedBy, ...inputProps }) {
  const [isVisible, setIsVisible] = useState(false);
  const errorId = `${id}-error`;
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={[describedBy, error && errorId].filter(Boolean).join(" ") || undefined}
          className={cn(controlStyles, "h-11 pr-12")}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Icon aria-hidden="true" className="size-5" />
        </button>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
