"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { IMAGE_TYPES, imageFileSchema } from "@/lib/schemas/image";
import { FieldError } from "./FormField";

function Preview({ url }) {
  return (
    <div className="relative flex aspect-[4/3] w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted text-muted-foreground">
      {url ? (
        <Image src={url} alt="Chosen photo" fill sizes="128px" className="object-cover" />
      ) : (
        <ImagePlus aria-hidden="true" className="size-7" />
      )}
    </div>
  );
}

/** Uploads one photo and gives its address to `onChange`. `value` is the current address. */
export function ImageUpload({ id, label, value, onChange, error }) {
  const inputRef = useRef(null);
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const message = uploadError || error;
  const errorId = `${id}-error`;

  async function handleFile(event) {
    const [file] = event.target.files;
    // Lets the user choose the same file again after an error.
    event.target.value = "";
    if (!file) return;

    const checked = imageFileSchema.safeParse(file);
    if (!checked.success) {
      setUploadError(checked.error.issues[0].message);
      return;
    }

    setUploadError("");
    setIsUploading(true);
    try {
      const { data } = await apiFetch("/users/me/images", { method: "POST", body: file });
      onChange(data.url);
    } catch (failure) {
      setUploadError(failure.message);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div role="group" aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className="mb-2 font-medium">
        {label}
      </p>
      <div className="flex items-center gap-4">
        <Preview url={value} />
        <div>
          <Button
            id={id}
            variant="outline"
            isLoading={isUploading}
            aria-describedby={message ? errorId : undefined}
            onClick={() => inputRef.current.click()}
          >
            {value ? "Change photo" : "Choose photo"}
          </Button>
          <p className="mt-2 text-sm text-muted-foreground">JPEG, PNG or WebP, up to 4 MB</p>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_TYPES.join(",")}
        onChange={handleFile}
        aria-label={label}
        tabIndex={-1}
        className="hidden"
      />
      <FieldError id={errorId} message={message} />
    </div>
  );
}
