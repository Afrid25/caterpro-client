"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGE_TYPES, imageFileSchema } from "@/lib/schemas/image";
import { FieldError } from "./FormField";
import { Photo } from "./Photo";

function Preview({ url }) {
  return (
    <div className="relative flex aspect-[4/3] w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted text-muted-foreground">
      <Photo
        src={url}
        alt="Chosen photo"
        sizes="128px"
        className="object-cover"
        fallback={<ImagePlus aria-hidden="true" className="size-7" />}
      />
    </div>
  );
}

/** Lets the user choose one photo, checks it, and gives the file to `onFile`. It uploads nothing. */
export function ImagePicker({ id, label, previewUrl, onFile, isLoading = false, disabled = false, error }) {
  const inputRef = useRef(null);
  const [fileError, setFileError] = useState("");
  const message = fileError || error;
  const errorId = `${id}-error`;

  function handleFile(event) {
    const [file] = event.target.files;
    // Lets the user choose the same file again after an error.
    event.target.value = "";
    if (!file) return;

    const checked = imageFileSchema.safeParse(file);
    setFileError(checked.success ? "" : checked.error.issues[0].message);
    if (checked.success) onFile(file);
  }

  return (
    <div role="group" aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className="mb-2 font-medium">
        {label}
      </p>
      <div className="flex items-center gap-4">
        <Preview url={previewUrl} />
        <div>
          <Button
            id={id}
            variant="outline"
            isLoading={isLoading}
            disabled={disabled}
            aria-describedby={message ? errorId : undefined}
            onClick={() => inputRef.current.click()}
          >
            {previewUrl ? "Change photo" : "Choose photo"}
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
