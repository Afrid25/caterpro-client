"use client";

import { useState } from "react";
import { uploadPhoto } from "@/lib/uploadPhoto";
import { ImagePicker } from "./ImagePicker";

/**
 * Uploads one photo and gives its address to `onChange`. `value` is the current address.
 * `onUploadingChange` tells a form to wait before it saves.
 */
export function ImageUpload({ id, label, value, onChange, onUploadingChange, error }) {
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function handleFile(file) {
    setUploadError("");
    setIsUploading(true);
    onUploadingChange?.(true);
    try {
      onChange(await uploadPhoto(file));
    } catch (failure) {
      setUploadError(failure.message);
    } finally {
      setIsUploading(false);
      onUploadingChange?.(false);
    }
  }

  return (
    <ImagePicker
      id={id}
      label={label}
      previewUrl={value}
      onFile={handleFile}
      isLoading={isUploading}
      error={uploadError || error}
    />
  );
}
