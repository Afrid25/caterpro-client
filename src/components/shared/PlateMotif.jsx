import { cn } from "cn";

/** An empty plate, drawn in CSS. Stands in for a missing photo and marks empty states. */
export function PlateMotif({ Icon, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex aspect-square items-center justify-center rounded-full border bg-background p-[12%] shadow-card",
        className
      )}
    >
      <span className="flex size-full items-center justify-center rounded-full border bg-muted text-muted-foreground">
        {Icon && <Icon className="size-2/5" strokeWidth={1.5} />}
      </span>
    </span>
  );
}
