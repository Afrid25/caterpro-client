import { z } from "zod";
import { phoneSchema, signUpSchema } from "./auth";

/** An empty field is fine, for example after a Google login. Anything else must pass `schema`. */
function optional(schema) {
  return z
    .string()
    .trim()
    .superRefine((value, context) => {
      if (value === "") return;
      const result = schema.safeParse(value);
      if (!result.success) context.addIssue({ code: "custom", message: result.error.issues[0].message });
    });
}

/** Same limits as the server, which checks again. */
export const personalProfileSchema = z.object({
  name: signUpSchema.shape.name,
  phone: optional(phoneSchema),
  address: optional(z.string().min(5, "Enter your address.").max(200, "Use at most 200 characters.")),
  image: z.string(),
});
