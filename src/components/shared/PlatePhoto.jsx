import Image from "next/image";
import { cn } from "cn";
import { PlateMotif } from "./PlateMotif";

/** Round photo, the brand motif. Set the width with `className`, and `sizes` to match it. */
export function PlatePhoto({ src, alt = "", sizes, className, imageClassName, ...imageProps }) {
  if (!src) return <PlateMotif className={className} />;

  return (
    <span
      className={cn("relative block aspect-square overflow-hidden rounded-full bg-muted", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
        {...imageProps}
      />
    </span>
  );
}
