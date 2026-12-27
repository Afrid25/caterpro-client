import { Star } from "lucide-react";
import { UserAvatar } from "@/components/layout/UserAvatar";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { Rating } from "@/components/shared/Rating";
import { formatDate } from "@/lib/format";
import { serverGet } from "@/lib/serverApi";

const REVIEWS_PER_PAGE = 5;

function Summary({ average, count }) {
  const text = average.toFixed(1);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="font-heading text-3xl font-bold">{text}</span>
      <Rating value={text} />
      <span className="text-muted-foreground">
        {count} {count === 1 ? "review" : "reviews"}
      </span>
    </div>
  );
}

function Review({ review }) {
  const { rating, comment, customerName, customerImage, createdAt } = review;
  return (
    <li className="py-5">
      <div className="flex items-center gap-3">
        <UserAvatar user={{ name: customerName, image: customerImage }} />
        <div className="min-w-0">
          <p className="font-semibold break-words">{customerName}</p>
          <p className="text-sm text-muted-foreground">{formatDate(createdAt)}</p>
        </div>
      </div>
      <div className="mt-3">
        <Rating value={rating} />
      </div>
      <p className="mt-2 break-words whitespace-pre-line">{comment}</p>
    </li>
  );
}

function NoReviews() {
  return (
    <p className="mt-3 flex items-start gap-2 text-muted-foreground">
      <Star aria-hidden="true" className="mt-1 size-4 shrink-0" />
      No reviews yet. Customers can review this package after their event.
    </p>
  );
}

/** Real reviews of one package. `getHref(page)` keeps the rest of the address. */
export async function PackageReviews({ packageId, page, getHref }) {
  const query = new URLSearchParams({ packageId, page, limit: REVIEWS_PER_PAGE });
  const { data, meta, error } = await serverGet(`/reviews?${query}`);

  return (
    <section id="reviews" aria-labelledby="package-reviews-heading" className="scroll-mt-24">
      <h2 id="package-reviews-heading" className="text-2xl font-bold tracking-tight">
        Reviews
      </h2>
      {error && <ErrorState title="We could not load the reviews" error={error} className="mt-4" />}
      {meta?.total === 0 && <NoReviews />}
      {meta?.total > 0 && (
        <>
          <Summary average={meta.averageRating} count={meta.total} />
          <ul className="mt-2 divide-y">
            {data.map((review) => (
              <Review key={review.id} review={review} />
            ))}
          </ul>
          <Pagination meta={meta} getHref={getHref} />
        </>
      )}
    </section>
  );
}
