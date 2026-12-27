"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormAlert } from "@/components/auth/AuthCard";
import { FormField } from "@/components/shared/FormField";
import { ImageUpload } from "@/components/shared/ImageUpload";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { showFieldErrors } from "@/lib/formErrors";
import { partnerFormSchema } from "@/lib/schemas/partner";

function getStartValues(profile) {
  return {
    businessName: profile?.businessName ?? "",
    description: profile?.description ?? "",
    contactNumber: profile?.contactNumber ?? "",
    address: profile?.address ?? "",
    image: profile?.image ?? "",
  };
}

/** `profile` is a rejected application to start from. `onAlreadyApplied` loads the current one. */
export function PartnerForm({ profile, onSent, onAlreadyApplied }) {
  const form = useForm({ resolver: zodResolver(partnerFormSchema), defaultValues: getStartValues(profile) });
  const { errors, isSubmitting } = form.formState;

  async function handleApply({ image, ...values }) {
    try {
      const { data } = await apiFetch("/managers/apply", {
        method: "POST",
        body: { ...values, ...(image && { image }) },
      });
      toast.success("Your application is sent.");
      onSent(data);
    } catch (error) {
      if (error.code === "ALREADY_APPLIED") {
        toast.error(error.message);
        onAlreadyApplied();
        return;
      }
      if (!showFieldErrors(error, form)) form.setError("root", { message: error.message });
    }
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(handleApply)} className="grid gap-5">
      <FormAlert message={errors.root?.message} />
      <FormField
        id="businessName"
        label="Business name"
        autoComplete="organization"
        error={errors.businessName?.message}
        {...form.register("businessName")}
      />
      <FormField
        as="textarea"
        id="description"
        label="About your business"
        hint="What you cook, the events you serve and how long you have worked."
        error={errors.description?.message}
        {...form.register("description")}
      />
      <FormField
        id="contactNumber"
        label="Contact number"
        type="tel"
        autoComplete="tel"
        error={errors.contactNumber?.message}
        {...form.register("contactNumber")}
      />
      <FormField
        id="address"
        label="Business address"
        autoComplete="street-address"
        error={errors.address?.message}
        {...form.register("address")}
      />
      <Controller
        control={form.control}
        name="image"
        render={({ field }) => (
          <ImageUpload
            id="image"
            label="Business photo (optional)"
            value={field.value}
            onChange={field.onChange}
            error={errors.image?.message}
          />
        )}
      />
      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Send application
      </Button>
    </form>
  );
}
