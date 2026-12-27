"use client";

import { X } from "lucide-react";
import { Photo } from "@/components/shared/Photo";
import { ImageUpload } from "@/components/shared/ImageUpload";
import { Button } from "@/components/ui/button";
import { MAX_PACKAGE_PHOTOS } from "@/lib/constants";

/** The photos of a package, as a list of addresses. The first one is on the card. */
export function PhotosField({ value, onChange, onUploadingChange, isUploading, error }) {
  return (
    <div className="grid gap-4">
      {value.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {value.map((url, index) => (
            <li key={url} className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
              <Photo src={url} alt={`Photo ${index + 1}`} sizes="200px" className="object-cover" />
              <Button
                variant="outline"
                size="icon"
                disabled={isUploading}
                aria-label={`Remove photo ${index + 1}`}
                onClick={() => onChange(value.filter((other) => other !== url))}
                className="absolute top-1.5 right-1.5"
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {value.length < MAX_PACKAGE_PHOTOS && (
        <ImageUpload
          id="images"
          label={value.length ? "Add another photo" : "Add a photo"}
          value=""
          onChange={(url) => onChange([...value, url])}
          onUploadingChange={onUploadingChange}
          error={error}
        />
      )}
    </div>
  );
}
