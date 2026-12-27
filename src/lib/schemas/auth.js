import { z } from "zod";

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_NAME_LENGTH = 80;
const PHONE_PATTERN = /^(?:\+?88)?01[3-9]\d{8}$/;

/** Shown while typing, and checked again on the server. */
export const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (value) => value.length >= MIN_PASSWORD_LENGTH },
  { label: "One upper-case letter", test: (value) => /[A-Z]/.test(value) },
  { label: "One lower-case letter", test: (value) => /[a-z]/.test(value) },
  { label: "One number", test: (value) => /\d/.test(value) },
];

const passwordSchema = z
  .string("Enter a password.")
  .max(MAX_PASSWORD_LENGTH, "Use at most 128 characters.")
  .refine((value) => PASSWORD_RULES.every(({ test }) => test(value)), "The password does not meet all the rules.");

export const emailSchema = z.string().trim().pipe(z.email("Enter a valid email address."));

export const phoneSchema = z
  .string("Enter your phone number.")
  .trim()
  .regex(PHONE_PATTERN, "Enter a Bangladeshi mobile number, such as 01712345678.");

/** What the sign-up request may hold. The server uses this one. */
export const signUpSchema = z.object({
  name: z
    .string("Enter your name.")
    .trim()
    .min(2, "Enter your name.")
    .max(MAX_NAME_LENGTH, "Use at most 80 characters."),
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
});

export const registerFormSchema = signUpSchema
  .extend({ confirmPassword: z.string().min(1, "Enter the password again.") })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "The two passwords are not the same.",
    // Without this, the check waits until every other field is right.
    when: ({ value }) => Boolean(value?.confirmPassword),
  });

export const loginFormSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password."),
});
