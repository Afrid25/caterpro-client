import { z } from "zod";
import { getFieldErrors } from "./fieldErrors";

/** Same limits as the server, which checks again. */
export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, "Enter the category name.").max(40, "Use at most 40 characters."),
  description: z.string().trim().min(5, "Write at least 5 characters.").max(200, "Use at most 200 characters."),
  image: z.string().min(1, "Upload a photo first."),
});

export function getCategoryErrors(values) {
  return getFieldErrors(categoryFormSchema, values);
}
