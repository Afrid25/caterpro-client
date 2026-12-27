import { Star } from "lucide-react";
import { cn } from "cn";

export const STARS = [1, 2, 3, 4, 5];

/** Stars for a rating from 1 to 5. An average is rounded only for the stars, never in the text. */
export function Rating({ value }) {
  return (
    <p className="flex gap-1">
      <span className="sr-only">Rated {value} out of 5</span>
      {STARS.map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={cn("size-4", star <= Math.round(value) ? "fill-primary text-primary" : "text-muted-foreground")}
        />
      ))}
    </p>
  );
}
