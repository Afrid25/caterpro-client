import { Suspense } from "react";
import Link from "next/link";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { Skeleton } from "@/components/shared/Skeletons";
import { serverGet } from "@/lib/serverApi";
import { SwipeRow } from "./SwipeRow";

const MAX_CATEGORIES = 6;
const GRID = "md:grid-cols-3 md:gap-8 [&>li]:w-[38%] md:[&>li]:w-auto";
const PLATE_SIZES = "(min-width: 1024px) 220px, (min-width: 768px) 30vw, 38vw";
const SKELETONS = [1, 2, 3, 4, 5, 6];

/** Most packages first. A category without public packages would open an empty list. */
function pickPopular(categories) {
  return categories
    .filter(({ packageCount }) => packageCount > 0)
    .toSorted((a, b) => b.packageCount - a.packageCount)
    .slice(0, MAX_CATEGORIES);
}

function CategoryPlate({ category }) {
  const { name, slug, image, packageCount } = category;
  return (
    <Link
      href={`/packages?category=${encodeURIComponent(slug)}`}
      className="group block rounded-xl text-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <PlatePhoto
        src={image}
        sizes={PLATE_SIZES}
        className="w-full"
        imageClassName="transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span className="mt-3 block font-heading text-lg font-semibold break-words group-hover:text-primary">
        {name}
      </span>
      <span className="block text-sm text-muted-foreground">
        {packageCount} {packageCount === 1 ? "package" : "packages"}
      </span>
    </Link>
  );
}

function Layout({ children }) {
  return (
    <section aria-labelledby="categories-heading" className="bg-muted">
      <div className="page-x grid gap-6 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-22">
        <div>
          <h2 id="categories-heading" className="text-3xl font-bold tracking-tight lg:text-5xl">
            Popular categories
          </h2>
          <p className="mt-3 max-w-sm text-muted-foreground lg:mt-5 lg:text-lg">
            Start with the kind of event or food you have in mind.
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

function Loading() {
  return (
    <Layout>
      <SwipeRow className={GRID}>
        {SKELETONS.map((key) => (
          <li key={key}>
            <Skeleton className="aspect-square rounded-full bg-border" />
            <Skeleton className="mx-auto mt-4 h-5 w-2/3 bg-border" />
          </li>
        ))}
      </SwipeRow>
    </Layout>
  );
}

/** Hidden when the call fails or no category has packages. */
async function Categories() {
  const { data } = await serverGet("/categories");
  const popular = pickPopular(data ?? []);
  if (!popular.length) return null;

  return (
    <Layout>
      <SwipeRow label="Popular categories" className={GRID}>
        {popular.map((category) => (
          <li key={category.id}>
            <CategoryPlate category={category} />
          </li>
        ))}
      </SwipeRow>
    </Layout>
  );
}

export function CategoryRow() {
  return (
    <Suspense fallback={<Loading />}>
      <Categories />
    </Suspense>
  );
}
