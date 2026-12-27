import { CircleAlert } from "lucide-react";
import { cn } from "cn";

export const controlStyles =
  "w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive";

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-2 text-sm font-medium text-destructive">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}

/**
 * Label, control, hint and error. `as` is "input", "textarea" or "select".
 * With react-hook-form: `<FormField id="name" label="Name" error={errors.name?.message} {...register("name")} />`
 */
export function FormField({ id, label, hint, error, as: Control = "input", className, ...controlProps }) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ");

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      <Control
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy || undefined}
        className={cn(controlStyles, Control === "textarea" ? "min-h-28 py-2.5" : "h-11")}
        {...controlProps}
      />
      {hint && (
        <p id={hintId} className="mt-2 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
