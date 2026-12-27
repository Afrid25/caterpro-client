import { CircleCheck } from "lucide-react";

const TEXTS = {
  1: "Request sent. The caterer will confirm it.",
  changed:
    "Request sent, but the details or the price are different from what the form showed. Please check them below. You can cancel while the request is pending.",
};

/** Shown once after sending. `kind` is the value of `new` in the address. */
export function SentNotice({ kind }) {
  if (!Object.hasOwn(TEXTS, kind ?? "")) return null;
  return (
    <p role="status" className="flex items-start gap-3 rounded-xl border bg-muted p-4 font-medium">
      <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      {TEXTS[kind]}
    </p>
  );
}
