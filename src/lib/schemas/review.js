import { z } from "zod";
import { getFieldErrors } from "./fieldErrors";

/** Same limits as the server, which checks again. */
const reviewFormSchema = z.object({
  rating: z.number().int().min(1, "Choose a rating from 1 to 5.").max(5),
  comment: z.string().trim().min(10, "Write at least 10 characters.").max(500, "Use at most 500 characters."),
});

export function getReviewErrors(values) {
  return getFieldErrors(reviewFormSchema, values);
}
