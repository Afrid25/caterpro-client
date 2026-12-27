import { z } from "zod";
import { emailSchema, phoneSchema } from "./auth";

export const MAX_FOOTER_LENGTH = 160;
export const MAX_ABOUT_LENGTH = 600;
const MAX_ADDRESS_LENGTH = 200;
const MAX_LINK_LENGTH = 200;

// "<" before a letter, "/", "!" or "?" starts a tag. "5 < 10" is still fine.
const HTML_TAG_PATTERN = /<[a-z/!?]/i;

/** An empty text clears the field. Anything else must pass `schema`. */
function clearable(schema) {
  return z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), schema], { error: (issue) => issue.errors?.at(-1)?.[0]?.message }));
}

function plainText(max) {
  return clearable(
    z
      .string()
      .max(max, `Use at most ${max} characters.`)
      .refine((value) => !HTML_TAG_PATTERN.test(value), "Use plain text, without HTML tags."),
  );
}

function socialLink(site, host, subdomains) {
  const pattern = new RegExp(`^https://(?:(?:${subdomains})\\.)?${host.replace(".", "\\.")}/[^\\s<>"'\\\\]+$`, "i");
  return clearable(
    z
      .string()
      .max(MAX_LINK_LENGTH, `Use at most ${MAX_LINK_LENGTH} characters.`)
      .regex(pattern, `Enter the full link of your ${site} page. It starts with https://${host}/`),
  );
}

/** The same rules as the server, which checks everything again. */
export const settingsFormSchema = z.object({
  phone: clearable(phoneSchema),
  email: clearable(emailSchema),
  address: plainText(MAX_ADDRESS_LENGTH),
  facebook: socialLink("Facebook", "facebook.com", "www|m"),
  instagram: socialLink("Instagram", "instagram.com", "www"),
  x: socialLink("X", "x.com", "www"),
  footerText: plainText(MAX_FOOTER_LENGTH),
  aboutIntro: plainText(MAX_ABOUT_LENGTH),
});
