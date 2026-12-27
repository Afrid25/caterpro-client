const SERVICE_MESSAGE = "We could not reach CaterPro. Check your connection and try again.";
const TOO_MANY_REQUESTS = 429;

const MESSAGES = {
  // One message for both cases, so nobody can find out which emails are registered.
  INVALID_EMAIL_OR_PASSWORD: "The email or password is not correct.",
  INVALID_EMAIL: "The email or password is not correct.",
};

/** Text for a failed login or sign-up. */
export function getAuthErrorMessage(error) {
  if (error?.status === TOO_MANY_REQUESTS) return "Too many tries. Wait a minute and try again.";
  return MESSAGES[error?.code] ?? SERVICE_MESSAGE;
}

export function isEmailTaken(error) {
  return Boolean(error?.code?.startsWith("USER_ALREADY_EXISTS"));
}

/** Text for the `?error=` that a failed Google login leaves in the address. */
export function getGoogleErrorMessage(code) {
  if (!code) return null;
  if (code === "account_not_linked") {
    return "This email already has a CaterPro password. Log in with your email and password.";
  }
  if (code === "access_denied") return "Google login was cancelled.";
  return "Google login did not work. Please try again.";
}
