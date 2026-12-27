import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import heroPlate from "../../../public/images/hero-plate.jpg";
import { EventBar } from "./EventBar";

const actionStyles = "h-12 px-5 lg:h-12 lg:text-base lg:pointer-fine:h-12";

function HeroText() {
  return (
    <div className="relative">
      <h1 className="text-[16vw] leading-[0.92] font-bold tracking-tight md:text-8xl lg:text-9xl">
        Feast,
        <br />
        <span className="text-primary">sorted.</span>
      </h1>
      <p className="mt-10 max-w-md text-lg text-muted-foreground md:mt-6 md:max-w-sm lg:mt-8 lg:max-w-md lg:text-xl">
        Fixed-price catering for weddings, birthdays and work events. Choose a package, send your
        request, and pay online after the event.
      </p>
      <div className="mt-6 flex flex-col gap-3 md:items-start lg:mt-8 lg:flex-row">
        <Link href="/packages" className={cn(buttonVariants(), actionStyles)}>
          Explore Catering Services
        </Link>
        <Link
          href="/become-a-partner"
          className={cn(buttonVariants({ variant: "outline" }), actionStyles)}
        >
          Become a Catering Partner
        </Link>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-label="Welcome">
      <div className="relative overflow-hidden bg-muted">
        {/* Part of the plate sits past the right edge on every screen. */}
        <PlatePhoto
          src={heroPlate}
          alt="Plate of chicken biryani, seen from above"
          sizes="(min-width: 1664px) 832px, (min-width: 768px) 52vw, 48vw"
          preload
          fetchPriority="high"
          className="absolute top-5 -right-[15vw] w-[48vw] md:top-1/2 md:-right-[10vw] md:w-[52vw] md:max-w-208 md:-translate-y-[54%] lg:w-[48vw]"
        />
        <div className="page-x pt-10 pb-20 md:pt-20 md:pb-32 lg:pb-36">
          <HeroText />
        </div>
      </div>
      <div className="page-x relative -mt-12 md:-mt-16">
        <EventBar />
      </div>
    </section>
  );
}
