import Link from "next/link";
import { Users } from "lucide-react";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { formatTaka } from "@/lib/format";

/** Name, category, price and the smallest order. All numbers come from the database. */
export function PackageSummary({ item }) {
  const { id, name, category, shortDescription, pricePerPerson, minGuests } = item;
  return (
    <div>
      {category && <p className="font-medium text-muted-foreground">{category.name}</p>}
      <h1 className="mt-1 text-3xl font-bold tracking-tight break-words">{name}</h1>
      <p className="mt-2 break-words text-muted-foreground">{shortDescription}</p>
      <p className="mt-4">
        <span className="font-heading text-3xl font-bold">{formatTaka(pricePerPerson)}</span>{" "}
        <span className="text-muted-foreground">per person</span>
      </p>
      <p className="mt-2 flex items-start gap-2 text-muted-foreground">
        <Users aria-hidden="true" className="mt-1 size-4 shrink-0" />
        <span>
          Minimum order: {minGuests} guests, {formatTaka(pricePerPerson * minGuests)}
        </span>
      </p>
      {/* The height is kept while the session loads. */}
      <div className="mt-4 min-h-11 lg:pointer-fine:min-h-10">
        <WishlistButton packageId={id} packageName={name} hasText />
      </div>
    </div>
  );
}
