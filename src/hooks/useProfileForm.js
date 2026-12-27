"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { showFieldErrors } from "@/lib/formErrors";

/**
 * A form for saved details. It sends only the fields that changed to `path`, so an old photo from
 * Google, which the server would refuse, stays as it is. `canClear` lets a saved field become empty.
 */
export function useProfileForm({ schema, startValues, path, message, canClear = false, onSaved }) {
  const [isUploading, setIsUploading] = useState(false);
  const form = useForm({ resolver: zodResolver(schema), defaultValues: startValues });
  const { isDirty, dirtyFields } = form.formState;

  async function handleSave(values) {
    const changed = Object.keys(values).filter((name) => dirtyFields[name]);
    const emptied = canClear ? [] : changed.filter((name) => values[name] === "");
    if (emptied.length > 0) {
      emptied.forEach((name) => form.setError(name, { message: "You can change this, but not remove it." }));
      return;
    }

    try {
      await apiFetch(path, {
        method: "PATCH",
        body: Object.fromEntries(changed.map((name) => [name, values[name]])),
      });
      form.reset(values);
      toast.success(message);
      onSaved?.();
    } catch (error) {
      if (!showFieldErrors(error, form)) form.setError("root", { message: error.message });
    }
  }

  return {
    form,
    onSubmit: form.handleSubmit(handleSave),
    canSave: isDirty && !isUploading,
    onUploadingChange: setIsUploading,
  };
}
