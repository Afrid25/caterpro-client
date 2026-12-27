import { z } from "zod";
import { phoneSchema } from "./auth";

/** Same limits as the server, which checks again. */
export const partnerFormSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Enter the business name.")
    .max(80, "Use at most 80 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters about your business.")
    .max(1000, "Use at most 1000 characters."),
  contactNumber: phoneSchema,
  address: z
    .string()
    .trim()
    .min(5, "Enter the business address.")
    .max(200, "Use at most 200 characters."),
  image: z.string(),
});
