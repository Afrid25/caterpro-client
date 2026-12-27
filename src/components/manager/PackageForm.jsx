"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FieldError } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { useLeaveGuard } from "@/hooks/useLeaveGuard";
import { apiFetch } from "@/lib/api";
import { showFieldErrors } from "@/lib/formErrors";
import { packageFormSchema } from "@/lib/schemas/package";
import { MenuItemsField } from "./MenuItemsField";
import { BasicsSection, ExtraSection, FormSection, PhotosSection, PriceSection } from "./PackageFormSections";
import { MY_PACKAGES_PATH } from "./packagePaths";
import { getStartValues, toPackageBody } from "./packageValues";

/** Moves to the first message on the page, also when it belongs to the photos or the menu. */
function showFirstError(formElement) {
  const message = formElement.querySelector("[role=alert]");
  message?.parentElement.querySelector("input:not([type=file]), select, textarea, button")?.focus({ preventScroll: true });
  message?.scrollIntoView({ block: "center" });
}

function LeaveDialog({ guard }) {
  return (
    <ConfirmDialog
      isOpen={guard.leaveTo !== null}
      onOpenChange={(isOpen) => !isOpen && guard.stay()}
      title="Leave without saving?"
      description="Your changes to this package will be lost."
      confirmLabel="Leave"
      cancelLabel="Stay"
      onConfirm={guard.leave}
    />
  );
}

/** One form for a new package and for changing `item`, a ManagedPackage. */
export function PackageForm({ item, categories }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [uploadCount, setUploadCount] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const form = useForm({
    resolver: zodResolver(packageFormSchema),
    defaultValues: getStartValues(item),
    shouldFocusError: false,
  });
  const { errors, isSubmitting, isDirty, submitCount } = form.formState;
  const guard = useLeaveGuard(isDirty && !isSaved);
  const isUploading = uploadCount > 0;

  useEffect(() => {
    if (submitCount > 0) showFirstError(formRef.current);
  }, [submitCount]);

  function handleUploadingChange(isStarted) {
    setUploadCount((count) => count + (isStarted ? 1 : -1));
  }

  async function handleSave(values) {
    try {
      await apiFetch(item ? `/packages/${item.id}` : "/packages", {
        method: item ? "PATCH" : "POST",
        body: toPackageBody(values),
      });
      setIsSaved(true);
      toast.success(item ? "Your changes are saved." : "Your package is added.");
      router.push(MY_PACKAGES_PATH);
    } catch (error) {
      if (!showFieldErrors(error, form)) form.setError("root", { message: error.message });
    }
  }

  return (
    <form ref={formRef} noValidate onSubmit={form.handleSubmit(handleSave)} className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <BasicsSection form={form} categories={categories} />
      <PhotosSection form={form} onUploadingChange={handleUploadingChange} isUploading={isUploading} />
      <PriceSection form={form} />
      <FormSection title="Menu" hint="Everything your guests get. Add at least one item.">
        <MenuItemsField form={form} onUploadingChange={handleUploadingChange} isUploading={isUploading} />
      </FormSection>
      <ExtraSection form={form} />
      <div className="sticky bottom-tab-bar z-10 -mx-4 border-t bg-background px-4 py-3 md:bottom-0 md:mx-0 md:px-0">
        <Button type="submit" isLoading={isSubmitting} disabled={isUploading || isSaved} className="w-full md:w-auto md:px-8">
          {isUploading ? "Uploading photo" : "Save package"}
        </Button>
        <FieldError message={errors.root?.message} />
      </div>
      <LeaveDialog guard={guard} />
    </form>
  );
}
