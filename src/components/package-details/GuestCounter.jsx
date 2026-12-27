import { Minus, Plus } from "lucide-react";
import { cn } from "cn";
import { controlStyles, FieldError } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { MAX_GUESTS } from "@/lib/constants";

const STEP = 10;

/** `value` is the typed text, so the box can be empty while typing. */
export function GuestCounter({ value, minGuests, error, onChange }) {
  const count = Number(value) || 0;
  const change = (step) => onChange(String(Math.min(MAX_GUESTS, Math.max(minGuests, count + step))));

  return (
    <div>
      <label htmlFor="guest-count" className="mb-2 block font-medium">
        Number of guests
      </label>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label={`${STEP} guests fewer`}
          disabled={count <= minGuests}
          onClick={() => change(-STEP)}
        >
          <Minus aria-hidden="true" />
        </Button>
        <input
          id="guest-count"
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? "guest-count-error" : undefined}
          className={cn(controlStyles, "h-11 flex-1 text-center lg:pointer-fine:h-10")}
        />
        <Button
          variant="outline"
          size="icon"
          aria-label={`${STEP} guests more`}
          disabled={count >= MAX_GUESTS}
          onClick={() => change(STEP)}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
      <FieldError id="guest-count-error" message={error} />
    </div>
  );
}
