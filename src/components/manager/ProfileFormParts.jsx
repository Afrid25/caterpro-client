import { Controller } from "react-hook-form";
import { ImageUpload } from "@/components/shared/ImageUpload";
import { Button } from "@/components/ui/button";

/** The photo field of a profile form. The form cannot be saved during an upload. */
export function ProfilePhoto({ id, label, profileForm }) {
  const { form, onUploadingChange } = profileForm;
  return (
    <Controller
      control={form.control}
      name="image"
      render={({ field, fieldState }) => (
        <ImageUpload
          id={id}
          label={label}
          value={field.value}
          onChange={field.onChange}
          onUploadingChange={onUploadingChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

export function SaveButton({ profileForm, children }) {
  return (
    <Button
      type="submit"
      isLoading={profileForm.form.formState.isSubmitting}
      disabled={!profileForm.canSave}
      className="w-full md:w-fit"
    >
      {children}
    </Button>
  );
}
