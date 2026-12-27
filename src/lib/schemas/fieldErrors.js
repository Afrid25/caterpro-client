import { z } from "zod";

/** The first message of each field, or an empty object when all are right. */
export function getFieldErrors(schema, values) {
  const { success, error } = schema.safeParse(values);
  if (success) return {};
  const { fieldErrors } = z.flattenError(error);
  return Object.fromEntries(Object.entries(fieldErrors).map(([name, [message]]) => [name, message]));
}
