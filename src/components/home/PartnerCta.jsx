import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import chefPlating from "../../../public/images/chef-plating.jpg";

export function PartnerCta() {
  return (
    <section aria-labelledby="partner-heading" className="page-x py-14 lg:py-22">
      <div className="grid overflow-hidden rounded-xl bg-primary text-primary-foreground md:grid-cols-2">
        <div className="flex flex-col items-start p-6 py-10 md:p-10 lg:p-16">
          <h2
            id="partner-heading"
            className="text-4xl leading-[1.05] font-bold tracking-tight text-balance lg:text-6xl"
          >
            Do you run a catering business?
          </h2>
          <p className="mt-4 max-w-md lg:mt-6 lg:text-lg">
            Tell us about your business. After approval you can publish packages, accept requests
            and follow every event in one place.
          </p>
          <Link
            href="/become-a-partner"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "mt-6 h-12 px-5 focus-visible:ring-background lg:mt-8 lg:h-12 lg:text-base lg:pointer-fine:h-12"
            )}
          >
            Become a Catering Partner
          </Link>
        </div>
        <div className="relative aspect-[3/2] md:aspect-auto">
          <Image
            src={chefPlating}
            alt="Two cooks finishing a row of plates"
            fill
            sizes="(min-width: 1200px) 568px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>
    </section>
  );
}
