import { Suspense } from "react";
import { UserAvatar } from "@/components/layout/UserAvatar";
import { Rating } from "@/components/shared/Rating";
import { serverGet } from "@/lib/serverApi";
import { SwipeRow } from "./SwipeRow";

function Review({ review }) {
  const { rating, comment, customerName, customerImage, packageName } = review;
  return (
    <figure className="flex h-full flex-col rounded-xl border bg-card p-5 shadow-card md:p-6">
      <Rating value={rating} />
      <blockquote className="mt-4 mb-6 line-clamp-8 text-lg break-words">{comment}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <UserAvatar user={{ name: customerName, image: customerImage }} />
        <span className="min-w-0">
          <span className="block font-semibold break-words">{customerName}</span>
          <span className="block text-sm break-words text-muted-foreground">{packageName}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Real reviews only. With none, or after a failed call, the section is not there at all. */
async function ReviewList() {
  const { data } = await serverGet("/reviews/latest");
  if (!data?.length) return null;

  return (
    <section aria-labelledby="reviews-heading" className="page-x pt-14 lg:pt-22">
      <h2
        id="reviews-heading"
        className="mb-6 text-3xl font-bold tracking-tight lg:mb-10 lg:text-5xl"
      >
        What customers say
      </h2>
      <SwipeRow
        label="Customer reviews"
        className="md:grid-cols-2 lg:grid-cols-3 [&>li]:w-[84%] md:[&>li]:w-auto"
      >
        {data.map((review) => (
          <li key={review.id}>
            <Review review={review} />
          </li>
        ))}
      </SwipeRow>
    </section>
  );
}

/** No skeleton: nobody knows yet whether there is anything to show. */
export function Testimonials() {
  return (
    <Suspense fallback={null}>
      <ReviewList />
    </Suspense>
  );
}
