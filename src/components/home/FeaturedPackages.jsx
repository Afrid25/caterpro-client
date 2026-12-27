import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PackageCard } from "@/components/shared/PackageCard";
import { PackageCardSkeleton } from "@/components/shared/Skeletons";
import { serverGet } from "@/lib/serverApi";
import { SwipeRow } from "./SwipeRow";

const GRID = "md:grid-cols-2 lg:grid-cols-4 [&>li]:w-[78%] md:[&>li]:w-auto";
const CARD_SIZES = "(min-width: 1024px) 280px, (min-width: 768px) 50vw, 78vw";
const SKELETONS = [1, 2, 3, 4];

// Any failure of this public list, even a 404, is a problem on our side that Retry may solve.
const LOAD_ERROR = { status: 503, message: "Please try again in a moment." };

function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading packages</span>
      <SwipeRow className={GRID}>
        {SKELETONS.map((key) => (
          <li key={key}>
            <PackageCardSkeleton />
          </li>
        ))}
      </SwipeRow>
    </div>
  );
}

async function PackageList() {
  const { data, error } = await serverGet("/packages/featured");
  if (error) return <ErrorState title="We could not load the packages" error={LOAD_ERROR} />;
  if (!data?.length) {
    return (
      <EmptyState message="There are no packages yet. Our catering partners are preparing the first ones.">
        <Link href="/become-a-partner" className={buttonVariants({ variant: "outline" })}>
          Offer your catering
        </Link>
      </EmptyState>
    );
  }

  return (
    <SwipeRow label="Featured packages" className={GRID}>
      {data.map((item) => (
        <li key={item.id}>
          <PackageCard item={item} sizes={CARD_SIZES} />
        </li>
      ))}
    </SwipeRow>
  );
}

export function FeaturedPackages() {
  return (
    <section aria-labelledby="featured-heading" className="page-x py-14 lg:py-22">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 lg:mb-10">
        <h2 id="featured-heading" className="text-3xl font-bold tracking-tight lg:text-5xl">
          Featured packages
        </h2>
        <Link
          href="/packages"
          className="group inline-flex min-h-11 items-center gap-2 rounded-lg font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          See all packages
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
      <Suspense fallback={<Loading />}>
        <PackageList />
      </Suspense>
    </section>
  );
}
