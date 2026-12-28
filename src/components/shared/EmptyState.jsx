import { UtensilsCrossed } from "lucide-react";
import { cn } from "cn";
import { PlateMotif } from "./PlateMotif";

/** One sentence and one action. Pass the action as children. */
export function EmptyState({ message, Icon = UtensilsCrossed, className, children }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 rounded-xl border bg-card px-6 py-12 text-center",
        className
      )}
    >
      <PlateMotif Icon={Icon} className="w-28" />
      <p className="max-w-sm text-balance">{message}</p>
      {children}
    </div>
  );
}
