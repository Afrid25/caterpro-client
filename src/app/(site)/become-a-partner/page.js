import { Suspense } from "react";
import { PartnerSection } from "@/components/partner/PartnerSection";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Become a partner | CaterPro" };

const STEPS = [
  { title: "Send your business details", text: "Fill in the form on this page." },
  { title: "An admin reviews it", text: "You see the result here. If it is not approved, you see why." },
  {
    title: "Start as a partner",
    text: "Publish packages with a fixed price per person, accept requests and follow every event.",
  },
];

export default function BecomeAPartnerPage() {
  return (
    <div className="page-x grid gap-10 py-10 md:py-14 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance lg:text-[2.75rem] lg:leading-[1.1]">
          Become a catering partner
        </h1>
        <p className="mt-3 max-w-lg text-muted-foreground">
          For catering businesses that want to offer their packages on CaterPro.
        </p>
        <ol className="mt-8">
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4 border-t py-5">
              <span aria-hidden="true" className="w-4 shrink-0 font-heading text-xl font-bold text-primary">
                {index + 1}
              </span>
              <div>
                <h2 className="font-heading text-lg font-semibold">{title}</h2>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0">
        <Suspense fallback={<RowsSkeleton count={4} />}>
          <PartnerSection />
        </Suspense>
      </div>
    </div>
  );
}
