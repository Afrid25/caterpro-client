import { MapPin, Phone } from "lucide-react";
import { PlatePhoto } from "@/components/shared/PlatePhoto";

/** The catering business. The API never sends the private email of the manager. */
export function BusinessCard({ business }) {
  const { businessName, description, contactNumber, address, image } = business;
  return (
    <section aria-labelledby="business-heading" className="rounded-xl border p-5 shadow-card md:p-6">
      <div className="flex items-center gap-4">
        <PlatePhoto src={image} sizes="64px" className="w-16 shrink-0" />
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Catering by</p>
          <h2 id="business-heading" className="text-lg font-semibold break-words">
            {businessName}
          </h2>
        </div>
      </div>
      {description && <p className="mt-4 break-words whitespace-pre-line">{description}</p>}
      <ul className="mt-4 grid gap-2 text-muted-foreground">
        <li className="flex items-start gap-3">
          <Phone aria-hidden="true" className="mt-1 size-4 shrink-0" />
          <a href={`tel:${contactNumber}`} className="-my-2.5 inline-flex min-h-11 items-center rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
            {contactNumber}
          </a>
        </li>
        {address && (
          <li className="flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span className="min-w-0 break-words">{address}</span>
          </li>
        )}
      </ul>
    </section>
  );
}
