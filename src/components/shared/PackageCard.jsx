import Link from "next/link";
import { Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { formatTaka } from "@/lib/format";
import { cn } from "cn";
import { Photo } from "./Photo";
import { PlateMotif } from "./PlateMotif";

function CardPhoto({ image, isAvailable, sizes, isFirst }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
      <Photo
        src={image}
        sizes={sizes}
        loading={isFirst ? "eager" : "lazy"}
        fetchPriority={isFirst ? "high" : undefined}
        className="object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        fallback={
          <span className="flex size-full items-center justify-center">
            <PlateMotif className="w-2/5" />
          </span>
        }
      />
      {!isAvailable && (
        <span className="absolute top-3 left-3 rounded-full bg-foreground px-3 py-1 text-sm font-medium text-background">
          Not available now
        </span>
      )}
    </div>
  );
}

/**
 * `item` is a PackageCard from the API contract. `query` goes along to the details page.
 * Only the wishlist can hold one with `isPublic: false`. Its details page does not open.
 * `isFirst` is for the card at the top of a page: its photo loads before the others.
 */
export function PackageCard({
  item,
  query = "",
  sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw",
  isFirst = false,
}) {
  const { id, name, shortDescription, image, category, pricePerPerson, minGuests, isAvailable, isPublic = true } = item;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <CardPhoto image={image} isAvailable={isAvailable && isPublic} sizes={sizes} isFirst={isFirst} />
      <WishlistButton packageId={id} packageName={name} className="absolute top-2 right-2" />
      <div className="flex flex-1 flex-col p-4">
        {category && <p className="text-sm font-medium text-muted-foreground">{category.name}</p>}
        <h3 className="mt-1 line-clamp-2 text-lg font-semibold break-words">{name}</h3>
        <p className="mt-1 line-clamp-2 text-muted-foreground break-words">{shortDescription}</p>
        <div className="mt-auto pt-4">
          <p>
            <span className="text-lg font-semibold">{formatTaka(pricePerPerson)}</span>{" "}
            <span className="text-sm text-muted-foreground">per person</span>
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Users aria-hidden="true" className="size-4 shrink-0" />
            From {minGuests} guests
          </p>
          {isPublic ? (
            <Link
              href={`/packages/${id}${query && `?${query}`}`}
              aria-label={`View details of ${name}`}
              className={cn(buttonVariants({ variant: "outline" }), "mt-4 w-full")}
            >
              View details
            </Link>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">This package is not offered at the moment.</p>
          )}
        </div>
      </div>
    </article>
  );
}
