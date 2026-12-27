import { z } from "zod";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/** The server checks again. This only saves the user a useless upload. */
export const imageFileSchema = z
  .file()
  .min(1, "This file is empty. Choose another photo.")
  .max(MAX_IMAGE_BYTES, "The photo is larger than 4 MB. Choose a smaller one.")
  .mime(IMAGE_TYPES, "Choose a JPEG, PNG or WebP photo.");
