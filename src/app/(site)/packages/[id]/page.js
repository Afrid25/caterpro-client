import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { BookingPanel } from "@/components/package-details/BookingPanel";
import { BusinessCard } from "@/components/package-details/BusinessCard";
import { Gallery } from "@/components/package-details/Gallery";
import { PackageReviews } from "@/components/package-details/PackageReviews";
import { PackageSummary } from "@/components/package-details/PackageSummary";
import { getPackageHref, readNumber, readPlan } from "@/components/packages/packageQuery";
import { ErrorState } from "@/components/shared/ErrorState";
import { MenuList } from "@/components/shared/MenuList";
import { Skeleton } from "@/components/shared/Skeletons";
import { serverGet } from "@/lib/serverApi";

// A badly formed id gives 400, an unknown or hidden package 404.
const NOT_FOUND_STATUSES = [400, 404];
const MAX_REVIEW_PAGE = 10_000;
const COLUMNS = "grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10";

// The title and the page need the same package, so one request serves both.
const getPackage = cache((id) => serverGet(`/packages/${encodeURIComponent(id)}`));

export async function generateMetadata({ params }) {
  const { data } = await getPackage((await params).id);
  return { title: `${data?.name ?? "Package"} | CaterPro`, description: data?.shortDescription };
}

function Loading() {
  return (
    <div role="status" className={COLUMNS}>
      <span className="sr-only">Loading package</span>
      <Skeleton className="aspect-[4/3] rounded-xl" />
      <div className="grid content-start gap-4">
        <Skeleton className="h-10" />
        <Skeleton className="h-20" />
        <Skeleton className="h-44" />
      </div>
    </div>
  );
}

function TextSection({ title, children }) {
  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-3 break-words whitespace-pre-line">{children}</p>
    </section>
  );
}

async function Details({ params, searchParams }) {
  const { data: item, error } = await getPackage((await params).id);
  if (error && NOT_FOUND_STATUSES.includes(error.status)) notFound();
  if (error) return <ErrorState title="We could not load this package" error={error} />;

  const query = await searchParams;
  const plan = readPlan(query);
  return (
    <div className={COLUMNS}>
      <Gallery images={item.images} name={item.name} />
      <div className="grid content-start gap-5 lg:sticky lg:top-24 lg:row-span-2 lg:self-start">
        <PackageSummary item={item} />
        <BookingPanel item={item} plan={plan} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-10">
        <TextSection title="About this package">{item.description}</TextSection>
        <section>
          <h2 className="mb-4 text-2xl font-bold tracking-tight">Menu</h2>
          <MenuList items={item.menuItems} listClassName="sm:grid-cols-2" />
        </section>
        {item.additionalInfo && <TextSection title="Good to know">{item.additionalInfo}</TextSection>}
        {item.manager && <BusinessCard business={item.manager} />}
        <Suspense fallback={<Skeleton className="h-40" />}>
          <PackageReviews
            packageId={item.id}
            page={readNumber(query.reviews, 1, MAX_REVIEW_PAGE) ?? 1}
            getHref={(page) => `${getPackageHref(item.id, { ...plan, reviews: page })}#reviews`}
          />
        </Suspense>
      </div>
    </div>
  );
}

export default function PackageDetailsPage({ params, searchParams }) {
  return (
    // Extra space on phones, so the booking bar never covers the end of the page.
    <div className="page-x pt-6 pb-28 md:pb-6 lg:py-10">
      <Suspense fallback={<Loading />}>
        <Details params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
