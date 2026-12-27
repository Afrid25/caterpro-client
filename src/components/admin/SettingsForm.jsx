"use client";

import { useWatch } from "react-hook-form";
import { refreshSiteSettings } from "@/app/dashboard/admin/settings/actions";
import { FormAlert } from "@/components/auth/AuthCard";
import { FormSection } from "@/components/manager/PackageFormSections";
import { SaveButton } from "@/components/manager/ProfileFormParts";
import { FormField } from "@/components/shared/FormField";
import { LeaveDialog } from "@/components/shared/LeaveDialog";
import { siteConfig } from "@/config/site";
import { useLeaveGuard } from "@/hooks/useLeaveGuard";
import { useProfileForm } from "@/hooks/useProfileForm";
import { MAX_ABOUT_LENGTH, MAX_FOOTER_LENGTH, settingsFormSchema } from "@/lib/schemas/settings";

const CONTACT_FIELDS = [
  { name: "phone", label: "Phone", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "address", label: "Address" },
];

const SOCIAL_FIELDS = [
  { name: "facebook", label: "Facebook", type: "url", placeholder: "https://facebook.com/" },
  { name: "instagram", label: "Instagram", type: "url", placeholder: "https://instagram.com/" },
  { name: "x", label: "X", type: "url", placeholder: "https://x.com/" },
];

function SettingsField({ form, name, ...fieldProps }) {
  return (
    <FormField id={name} error={form.formState.errors[name]?.message} {...fieldProps} {...form.register(name)} />
  );
}

function CountedTextarea({ form, name, max, hint, ...fieldProps }) {
  const { length } = useWatch({ control: form.control, name }).trim();
  const count = length > max ? `${length} of ${max} characters, ${length - max} too many` : `${length} of ${max} characters`;
  return <SettingsField as="textarea" form={form} name={name} hint={`${hint} ${count}.`} {...fieldProps} />;
}

/** The settings are saved already. If this fails, the pages refresh themselves within a minute. */
function refreshPublicPages() {
  refreshSiteSettings().catch((error) => console.error("The public pages were not refreshed", error));
}

/** `saved` misses the fields that were never saved, and the site shows its own values for them. */
export function SettingsForm({ saved }) {
  const profileForm = useProfileForm({
    schema: settingsFormSchema,
    startValues: { ...siteConfig.settings, ...saved },
    path: "/settings",
    message: "The settings are saved.",
    canClear: true,
    onSaved: refreshPublicPages,
  });
  const { form } = profileForm;
  const guard = useLeaveGuard(form.formState.isDirty);

  return (
    <form noValidate onSubmit={profileForm.onSubmit} className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <FormSection title="Contact" hint="Shown in the footer and on the contact page. An empty field is hidden.">
        {CONTACT_FIELDS.map((field) => (
          <SettingsField key={field.name} form={form} {...field} />
        ))}
      </FormSection>
      <FormSection title="Social links" hint="The full link of each page. An empty link hides its icon.">
        {SOCIAL_FIELDS.map((field) => (
          <SettingsField key={field.name} form={form} {...field} />
        ))}
      </FormSection>
      <FormSection title="Site text" hint="Plain text only.">
        <CountedTextarea
          form={form}
          name="footerText"
          label="Footer text"
          hint="Under the logo in the footer."
          max={MAX_FOOTER_LENGTH}
        />
        <CountedTextarea
          form={form}
          name="aboutIntro"
          label="About introduction"
          hint="At the top of the About page."
          max={MAX_ABOUT_LENGTH}
          rows={7}
        />
      </FormSection>
      <FormAlert message={form.formState.errors.root?.message} />
      <SaveButton profileForm={profileForm}>Save settings</SaveButton>
      <LeaveDialog guard={guard} description="Your changes to the settings will be lost." />
    </form>
  );
}
