import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import heroPlate from "../../../public/images/hero-plate.jpg";
import { EventBar } from "./EventBar";
import { HideFromPartners } from "./HideFromPartners";

const actionStyles = "h-12 px-5 lg:h-12 lg:text-base lg:pointer-fine:h-12";

function HeroText() {
  return (
    <div>
      {/* The small pull to the left lines the letters up with the logo. */}
      <h1 className="-ml-[0.04em] text-[16vw] leading-[0.92] font-bold tracking-tight md:text-8xl lg:text-9xl">
        Feast,
        <br />
        <span className="text-primary">sorted.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted-foreground md:max-w-sm lg:mt-8 lg:max-w-md lg:text-xl">
        Fixed-price catering for weddings, birthdays and work events. Choose a package, send your
        request, and pay online after the event.
      </p>
      <div className="mt-6 flex flex-col gap-3 md:items-start lg:mt-8 lg:flex-row lg:flex-wrap">
        <Link href="/packages" className={cn(buttonVariants(), actionStyles)}>
          Explore Catering Services
        </Link>
        <HideFromPartners>
          <Link
            href="/become-a-partner"
            className={cn(buttonVariants({ variant: "outline" }), actionStyles)}
          >
            Become a Catering Partner
          </Link>
        </HideFromPartners>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-label="Welcome">
      <div className="bg-muted">
        {/* The plate is a normal grid item in the navbar's container, so it never leaves the page. */}
        <div className="page-x grid items-center gap-8 pt-8 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-28 lg:gap-10">
          <HeroText />
          <PlatePhoto
            src={heroPlate}
            alt="Plate of chicken biryani, seen from above"
            sizes="(min-width: 1280px) 512px, (min-width: 768px) 44vw, 240px"
            preload
            fetchPriority="high"
            className="w-full max-w-60 justify-self-center border shadow-card md:max-w-lg md:justify-self-end"
          />
        </div>
      </div>
      <div className="page-x relative -mt-12 md:-mt-16">
        <EventBar />
      </div>
    </section>
  );
}
