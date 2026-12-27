"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/shared/FormField";
import { ImagePicker } from "@/components/shared/ImagePicker";
import { Button } from "@/components/ui/button";
import { useAfterLogin } from "@/hooks/useAfterLogin";
import { usePhotoChoice } from "@/hooks/usePhotoChoice";
import { apiFetch } from "@/lib/api";
import { clearApiToken } from "@/lib/apiToken";
import { authClient } from "@/lib/authClient";
import { getAuthErrorMessage, isEmailTaken } from "@/lib/authErrors";
import { withReturnPath } from "@/lib/returnPath";
import { registerFormSchema } from "@/lib/schemas/auth";
import { uploadPhoto } from "@/lib/uploadPhoto";
import { FormAlert } from "./AuthCard";
import { PasswordField } from "./PasswordField";
import { PasswordRules } from "./PasswordRules";

const EMPTY_FORM = { name: "", email: "", phone: "", password: "", confirmPassword: "" };

function EmailTakenMessage({ loginHref }) {
  return (
    <span>
      This email already has an account.{" "}
      <Link href={loginHref} className="underline underline-offset-4">
        Log in instead
      </Link>
    </span>
  );
}

/** Needs the new account, so it runs after sign-up. Gives false when the photo could not be saved. */
async function savePhoto(file) {
  try {
    clearApiToken();
    const image = await uploadPhoto(file);
    await apiFetch("/users/me", { method: "PATCH", body: { image } });
    return true;
  } catch (error) {
    console.error("Saving the profile photo failed", error);
    return false;
  }
}

export function RegisterForm({ returnTo }) {
  const openNextPage = useAfterLogin(returnTo);
  const { refetch: refetchSession } = authClient.useSession();
  const { file: photo, previewUrl, choosePhoto } = usePhotoChoice();
  const form = useForm({ resolver: zodResolver(registerFormSchema), defaultValues: EMPTY_FORM });
  const { errors, isSubmitting } = form.formState;
  const password = useWatch({ control: form.control, name: "password" });

  async function handleRegister({ name, email, phone, password: newPassword }) {
    const { error } = await authClient.signUp
      .email({ name, email, phone, password: newPassword })
      .catch((cause) => ({ error: cause }));

    if (isEmailTaken(error)) {
      const loginHref = withReturnPath("/login", returnTo);
      form.setError("email", { message: <EmailTakenMessage loginHref={loginHref} /> }, { shouldFocus: true });
      return;
    }
    if (error) {
      form.setError("root", { message: getAuthErrorMessage(error) });
      return;
    }
    const isPhotoSaved = photo ? await savePhoto(photo) : true;
    // The session was read before the photo was saved, so the navbar needs it again.
    if (photo && isPhotoSaved) await refetchSession();

    // Next.js keeps a left page in memory, so empty the password fields.
    form.reset();
    toast.success("Your account is ready.");
    if (!isPhotoSaved) toast.error("Your photo could not be saved. You can add it later.");
    openNextPage();
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(handleRegister)} className="grid gap-5">
      <FormAlert message={errors.root?.message} />
      <FormField id="name" label="Full name" autoComplete="name" error={errors.name?.message} {...form.register("name")} />
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <FormField
        id="phone"
        label="Phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...form.register("phone")}
      />
      <div>
        <PasswordField
          id="password"
          label="Password"
          autoComplete="new-password"
          describedBy="password-rules"
          error={errors.password?.message}
          {...form.register("password")}
        />
        <PasswordRules id="password-rules" value={password} />
      </div>
      <PasswordField
        id="confirmPassword"
        label="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...form.register("confirmPassword")}
      />
      <ImagePicker
        id="photo"
        label="Photo (optional)"
        previewUrl={previewUrl}
        onFile={choosePhoto}
        disabled={isSubmitting}
      />
      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Create account
      </Button>
    </form>
  );
}
