import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { getPlanQuery } from "@/components/packages/packageQuery";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";

/** Why a package is only close. The words come from the flags of the server, never from the AI. */
function getWarnings({ package: item, isOverBudget, isUnderMinimum, isOffPreference, maxGuestsInBudget }) {
  return [
    isOverBudget &&
      (maxGuestsInBudget ? `Over your budget. It covers up to ${maxGuestsInBudget} guests.` : "Over your budget"),
    isUnderMinimum && `Starts from ${item.minGuests} guests`,
    isOffPreference && "Does not match your food preference",
  ].filter(Boolean);
}

/** One package from the database. Every number here is a value of the server. */
export function SuggestionCard({ suggestion, guests, onOpen }) {
  const { package: item, total, menuIdea } = suggestion;
  const query = guests && total !== null ? getPlanQuery({ guests }) : "";

  return (
    <article className="grid gap-3 rounded-xl border p-3">
      <div className="flex items-start gap-3">
        <PlatePhoto src={item.image} sizes="64px" className="size-16 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-semibold break-words">{item.name}</h3>
          <p className="text-sm text-muted-foreground">{formatTaka(item.pricePerPerson)} per person</p>
          {total !== null && (
            <p className="mt-1">
              <span className="font-semibold">{formatTaka(total)}</span>{" "}
              <span className="text-sm text-muted-foreground">for {guests} guests</span>
            </p>
          )}
        </div>
      </div>
      {getWarnings(suggestion).map((text) => (
        <p key={text} className="flex items-start gap-2 text-sm font-medium">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {text}
        </p>
      ))}
      {menuIdea.length > 0 && (
        <p className="text-sm break-words">
          <span className="text-muted-foreground">From the menu:</span> {menuIdea.join(", ")}
        </p>
      )}
      <Link
        href={`/packages/${item.id}${query && `?${query}`}`}
        onClick={onOpen}
        aria-label={`View details of ${item.name}`}
        className={buttonVariants({ variant: "outline" })}
      >
        View details
      </Link>
    </article>
  );
}
