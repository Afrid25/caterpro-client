import { z } from "zod";

/** Same limits as the server, which checks again. */
export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, "Enter the category name.").max(40, "Use at most 40 characters."),
  description: z.string().trim().min(5, "Write at least 5 characters.").max(200, "Use at most 200 characters."),
  image: z.string().min(1, "Upload a photo first."),
});

/** The first message of each field, or an empty object when all are right. */
export function getCategoryErrors(values) {
  const { success, error } = categoryFormSchema.safeParse(values);
  if (success) return {};
  const { fieldErrors } = z.flattenError(error);
  return Object.fromEntries(Object.entries(fieldErrors).map(([name, [message]]) => [name, message]));
}
