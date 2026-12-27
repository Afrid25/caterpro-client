"use client";

import { FormAlert } from "@/components/auth/AuthCard";
import { FormField } from "@/components/shared/FormField";
import { useProfileForm } from "@/hooks/useProfileForm";
import { partnerFormSchema } from "@/lib/schemas/partner";
import { FormSection } from "./PackageFormSections";
import { ProfilePhoto, SaveButton } from "./ProfileFormParts";

/** What customers see on every package page of this manager. */
export function BusinessProfileForm({ profile }) {
  const profileForm = useProfileForm({
    schema: partnerFormSchema,
    startValues: {
      businessName: profile.businessName,
      description: profile.description,
      contactNumber: profile.contactNumber,
      address: profile.address,
      image: profile.image ?? "",
    },
    path: "/managers/me",
    message: "Your business profile is saved.",
  });
  const { register, formState } = profileForm.form;
  const { errors } = formState;

  return (
    <form noValidate onSubmit={profileForm.onSubmit}>
      <FormSection title="Business profile" hint="Customers see this on your package pages.">
        <FormAlert message={errors.root?.message} />
        <FormField
          id="business-name"
          label="Business name"
          autoComplete="organization"
          error={errors.businessName?.message}
          {...register("businessName")}
        />
        <FormField
          as="textarea"
          id="business-description"
          label="About your business"
          error={errors.description?.message}
          {...register("description")}
        />
        <FormField
          id="business-phone"
          label="Contact number"
          type="tel"
          error={errors.contactNumber?.message}
          {...register("contactNumber")}
        />
        <FormField
          id="business-address"
          label="Business address"
          error={errors.address?.message}
          {...register("address")}
        />
        <ProfilePhoto id="business-image" label="Business photo" profileForm={profileForm} />
        <SaveButton profileForm={profileForm}>Save business profile</SaveButton>
      </FormSection>
    </form>
  );
}
