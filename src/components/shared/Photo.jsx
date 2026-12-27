"use client";

import { useState } from "react";
import Image from "next/image";
import { getCloudinaryUrl, isCloudinaryUrl } from "@/lib/cloudinary";

/**
 * Fills its parent, which must be `relative` and have a fixed shape. Uploaded photos come straight
 * from Cloudinary at the right size, local ones through Next.js. `fallback` shows if it fails.
 */
export function Photo({ src, alt = "", fallback = null, ...imageProps }) {
  const [failedSrc, setFailedSrc] = useState(null);
  if (!src || failedSrc === src) return fallback;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loader={isCloudinaryUrl(src) ? getCloudinaryUrl : undefined}
      onError={() => setFailedSrc(src)}
      {...imageProps}
    />
  );
}
