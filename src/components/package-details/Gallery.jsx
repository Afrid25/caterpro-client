"use client";

import { useState } from "react";
import { cn } from "cn";
import { Photo } from "@/components/shared/Photo";
import { PlateMotif } from "@/components/shared/PlateMotif";

const FALLBACK = (
  <span className="flex size-full items-center justify-center">
    <PlateMotif className="w-1/3" />
  </span>
);

/** One large photo, and small ones to choose from when there are more. */
export function Gallery({ images, name }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-skeleton">
        <Photo
          src={images[current]}
          alt={`${name}, photo ${current + 1} of ${images.length}`}
          sizes="(min-width: 1024px) 760px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
          fallback={FALLBACK}
        />
      </div>
      {images.length > 1 && (
        <ul aria-label="Photos" className="grid grid-cols-5 gap-2 md:gap-3">
          {images.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === current}
                onClick={() => setCurrent(index)}
                className={cn(
                  "relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  index === current && "ring-2 ring-primary ring-offset-2"
                )}
              >
                <Photo src={url} sizes="(min-width: 1024px) 150px, 18vw" className="object-cover" fallback={FALLBACK} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
