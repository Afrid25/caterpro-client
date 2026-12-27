"use client";

import { FormAlert } from "@/components/auth/AuthCard";
import { FormField } from "@/components/shared/FormField";
import { useAccount } from "@/hooks/useAccount";
import { useProfileForm } from "@/hooks/useProfileForm";
import { personalProfileSchema } from "@/lib/schemas/profile";
import { FormSection } from "./PackageFormSections";
import { ProfilePhoto, SaveButton } from "./ProfileFormParts";

/** `privacy` says who sees these details. */
export function PersonalProfileForm({ user, privacy }) {
  const { refresh } = useAccount();
  const profileForm = useProfileForm({
    schema: personalProfileSchema,
    startValues: {
      name: user.name,
      phone: user.phone ?? "",
      address: user.address ?? "",
      image: user.image ?? "",
    },
    path: "/users/me",
    message: "Your personal profile is saved.",
    // The name and photo in the header come from the session.
    onSaved: refresh,
  });
  const { register, formState } = profileForm.form;
  const { errors } = formState;

  return (
    <form noValidate onSubmit={profileForm.onSubmit}>
      <FormSection title="Personal profile" hint={`${privacy} You log in as ${user.email}.`}>
        <FormAlert message={errors.root?.message} />
        <FormField
          id="personal-name"
          label="Your name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <FormField
          id="personal-phone"
          label="Your phone number"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <FormField
          id="personal-address"
          label="Your address"
          autoComplete="street-address"
          error={errors.address?.message}
          {...register("address")}
        />
        <ProfilePhoto id="personal-image" label="Your photo" profileForm={profileForm} />
        <SaveButton profileForm={profileForm}>Save personal profile</SaveButton>
      </FormSection>
    </form>
  );
}
