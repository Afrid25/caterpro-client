"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FormField } from "@/components/shared/FormField";
import { ImageUpload } from "@/components/shared/ImageUpload";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { categoryFormSchema, getCategoryErrors } from "@/lib/schemas/category";

function getStartValues(category) {
  return { name: category?.name ?? "", description: category?.description ?? "", image: category?.image ?? "" };
}

function saveCategory(category, values) {
  const body = categoryFormSchema.parse(values);
  return apiFetch(category ? `/categories/${category.id}` : "/categories", { method: category ? "PATCH" : "POST", body });
}

/** One dialog to add a category, or to change `category`. `onSaved` must load the list again. */
export function CategoryDialog({ category, onSaved, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState(() => getStartValues(category));
  const [errors, setErrors] = useState({});
  const [isUploading, setIsUploading] = useState(false);

  function handleOpen() {
    setValues(getStartValues(category));
    setErrors({});
    setIsOpen(true);
  }

  async function handleConfirm() {
    if (isUploading) throw new Error("Wait until the photo is uploaded.");
    const found = getCategoryErrors(values);
    setErrors(found);
    if (Object.keys(found).length > 0) throw new Error("Please check the highlighted fields.");

    try {
      await saveCategory(category, values);
    } catch (error) {
      setErrors(error.fields ?? {});
      throw error;
    }
    toast.success(category ? "Your changes are saved." : "The category is added.");
    onSaved();
  }

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));
  const getProps = (name) => ({
    value: values[name],
    error: errors[name],
    onChange: (event) => setField(name, event.target.value),
  });

  return (
    <>
      <Button
        variant={category ? "outline" : "default"}
        aria-label={category ? `Edit ${category.name}` : undefined}
        onClick={handleOpen}
        className={className}
      >
        {category ? "Edit" : "Add category"}
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={category ? `Edit ${category.name}` : "New category"}
        description="Customers see this on the home page and in the package filter."
        confirmLabel="Save category"
        confirmVariant="default"
        onConfirm={handleConfirm}
      >
        <div className="grid gap-5">
          <FormField id="category-name" label="Name" maxLength={40} {...getProps("name")} />
          <FormField as="textarea" id="category-description" label="Description" maxLength={200} {...getProps("description")} />
          <ImageUpload
            id="category-image"
            label="Photo"
            value={values.image}
            onChange={(url) => setField("image", url)}
            onUploadingChange={setIsUploading}
            error={errors.image}
          />
        </div>
      </ConfirmDialog>
    </>
  );
}
