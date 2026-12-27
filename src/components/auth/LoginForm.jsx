"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { useAfterLogin } from "@/hooks/useAfterLogin";
import { authClient } from "@/lib/authClient";
import { getAuthErrorMessage } from "@/lib/authErrors";
import { loginFormSchema } from "@/lib/schemas/auth";
import { FormAlert } from "./AuthCard";
import { GoogleButton } from "./GoogleButton";
import { PasswordField } from "./PasswordField";

/** `googleError` is the text for a Google login that just failed. */
export function LoginForm({ returnTo, googleError }) {
  const openNextPage = useAfterLogin(returnTo);
  const form = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting, isSubmitted } = form.formState;

  function showError(error) {
    form.setError("root", { message: getAuthErrorMessage(error) });
  }

  async function handleLogin(values) {
    const { error } = await authClient.signIn.email(values).catch((cause) => ({ error: cause }));
    if (error) {
      showError(error);
      return;
    }
    // Next.js keeps a left page in memory, so empty the password field.
    form.reset();
    toast.success("You are logged in.");
    openNextPage();
  }

  return (
    <div className="grid gap-5">
      <FormAlert message={errors.root?.message ?? (isSubmitted ? null : googleError)} />
      <form noValidate onSubmit={form.handleSubmit(handleLogin)} className="grid gap-5">
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...form.register("email")}
        />
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...form.register("password")}
        />
        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Log in
        </Button>
      </form>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton returnTo={returnTo} isDisabled={isSubmitting} onError={showError} />
    </div>
  );
}
