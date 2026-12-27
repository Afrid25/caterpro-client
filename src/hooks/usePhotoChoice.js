"use client";

import { useEffect, useState } from "react";

/** Keeps a chosen photo in the browser until it can be uploaded. */
export function usePhotoChoice() {
  const [choice, setChoice] = useState({ file: null, previewUrl: "" });

  // Frees the memory of the preview when another photo is chosen or the page is left.
  useEffect(() => {
    const { previewUrl } = choice;
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [choice]);

  return {
    ...choice,
    choosePhoto: (file) => setChoice({ file, previewUrl: URL.createObjectURL(file) }),
  };
}
