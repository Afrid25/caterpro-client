import { emailSchema } from "./auth";
import { getFieldErrors } from "./fieldErrors";
import { partnerFormSchema } from "./partner";

/** The same business fields as a partner application. The photo is added later by the manager. */
const managerFormSchema = partnerFormSchema.omit({ image: true }).extend({ email: emailSchema });

export function getManagerErrors(values) {
  return getFieldErrors(managerFormSchema, values);
}
