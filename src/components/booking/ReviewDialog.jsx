"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FieldError, FormField } from "@/components/shared/FormField";
import { STARS } from "@/components/shared/Rating";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { getReviewErrors } from "@/lib/schemas/review";

const START_VALUES = { rating: 0, comment: "" };

/** Five radio buttons that look like stars, so the arrow keys work too. */
function RatingField({ value, error, onChange }) {
  return (
    <fieldset aria-describedby={error ? "review-rating-error" : undefined}>
      <legend className="mb-2 font-medium">Your rating</legend>
      <div className="flex">
        {STARS.map((star) => (
          <label
            key={star}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <input
              type="radio"
              name="review-rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              className="sr-only"
            />
            <span className="sr-only">{star} out of 5</span>
            <Star
              aria-hidden="true"
              className={cn("size-7", star <= value ? "fill-primary text-primary" : "text-muted-foreground")}
            />
          </label>
        ))}
      </div>
      <FieldError id="review-rating-error" message={error} />
    </fieldset>
  );
}

/** One review for a completed and paid booking. The server checks that again. */
export function ReviewDialog({ booking, isDisabled, onChanged }) {
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState(START_VALUES);
  const [errors, setErrors] = useState({});

  async function handleConfirm() {
    const found = getReviewErrors(values);
    setErrors(found);
    if (Object.keys(found).length) throw new Error("Please check the highlighted fields.");

    try {
      await apiFetch("/reviews", { method: "POST", body: { bookingId: booking.id, ...values } });
    } catch (error) {
      setErrors(error.fields ?? {});
      throw error;
    }
    toast.success("Thank you. Your review is published.");
    onChanged();
  }

  return (
    <>
      <Button disabled={isDisabled} onClick={() => setIsOpen(true)}>
        Write a review
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={`Review ${booking.package.name}`}
        description="Everyone can read it with your name. You cannot change it afterwards."
        confirmLabel="Publish review"
        confirmVariant="default"
        onConfirm={handleConfirm}
      >
        <div className="grid gap-5">
          <RatingField value={values.rating} error={errors.rating} onChange={(rating) => setValues({ ...values, rating })} />
          <FormField
            as="textarea"
            id="review-comment"
            label="Your comment"
            hint="10 to 500 characters"
            maxLength={500}
            value={values.comment}
            error={errors.comment}
            onChange={(event) => setValues({ ...values, comment: event.target.value })}
          />
        </div>
      </ConfirmDialog>
    </>
  );
}
