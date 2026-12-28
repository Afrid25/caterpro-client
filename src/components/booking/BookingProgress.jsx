import { Check, X } from "lucide-react";
import { cn } from "cn";
import { formatDateTime } from "@/lib/format";

const STEPS = [
  { status: "pending", label: "Requested" },
  { status: "confirmed", label: "Confirmed" },
  { status: "preparation", label: "Preparation" },
  { status: "in_progress", label: "In Progress" },
  { status: "completed", label: "Completed" },
];
const ENDINGS = { rejected: "Rejected", cancelled: "Cancelled" };

/** A rejected or cancelled booking shows only what happened. Any other one also shows what is next. */
function getSteps({ status, statusHistory }) {
  const reached = new Map(statusHistory.map((entry) => [entry.status, entry]));
  if (ENDINGS[status]) {
    return [
      { ...STEPS[0], entry: reached.get("pending") },
      { status, label: ENDINGS[status], entry: reached.get(status), isEnding: true },
    ];
  }
  return STEPS.map((step) => ({ ...step, entry: reached.get(step.status) }));
}

function Step({ step, isCurrent, people }) {
  const { label, entry, isEnding } = step;
  const Icon = isEnding ? X : Check;

  return (
    <li aria-current={isCurrent ? "step" : undefined} className="relative flex gap-4 pb-6 last:pb-0 [&:last-child>span:first-child]:hidden">
      <span aria-hidden="true" className={cn("absolute top-8 bottom-0 left-4 w-px bg-border", entry && !isCurrent && "bg-foreground")} />
      <span
        aria-hidden="true"
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full border bg-background",
          entry && "border-foreground bg-foreground text-background",
          isEnding && "border-destructive bg-destructive"
        )}
      >
        {entry && <Icon className="size-4" />}
      </span>
      <div className="min-w-0 pt-1">
        <p className={cn("font-medium", !entry && "text-muted-foreground")}>{label}</p>
        <p className="text-sm break-words text-muted-foreground">
          {entry ? `${formatDateTime(entry.at)}, by ${people[entry.by]}` : "Not yet"}
        </p>
      </div>
    </li>
  );
}

/** Every change of state, with its time. `people` names the `customer` and the `manager`. */
export function BookingProgress({ booking, people }) {
  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <h2 className="text-lg font-semibold">Progress</h2>
      <ol className="mt-4">
        {getSteps(booking).map((step) => (
          <Step key={step.status} step={step} isCurrent={step.status === booking.status} people={people} />
        ))}
      </ol>
    </section>
  );
}
