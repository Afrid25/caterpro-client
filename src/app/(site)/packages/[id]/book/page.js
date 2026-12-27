import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { InactiveNotice } from "@/components/auth/InactiveNotice";
import { SwitchAccountButton } from "@/components/auth/SwitchAccountButton";
import { BookingForm } from "@/components/booking/BookingForm";
import { getPlanQuery, readPlan } from "@/components/packages/packageQuery";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { MessagePage } from "@/components/shared/MessagePage";
import { Skeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { withReturnPath } from "@/lib/returnPath";
import { serverGet } from "@/lib/serverApi";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "Request a booking | CaterPro" };

const NOT_FOUND_STATUSES = [400, 404];

function Loading() {
  return (
    <div role="status" className="page-x grid gap-5 py-6 lg:py-10">
      <span className="sr-only">Loading the booking form</span>
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-96 rounded-xl" />
    </div>
  );
}

function Unavailable({ packagePath }) {
  return (
    <EmptyState message="This package is currently unavailable, so it cannot be booked.">
      <Link href={packagePath} className={buttonVariants({ variant: "outline" })}>
        Back to the package
      </Link>
    </EmptyState>
  );
}

function BookingContent({ item, error, plan, packagePath }) {
  if (error) return <ErrorState title="We could not load this package" error={error} />;
  if (!item.isAvailable) return <Unavailable packagePath={packagePath} />;
  return <BookingForm item={item} plan={plan} />;
}

async function BookingRequest({ params, searchParams }) {
  const { id } = await params;
  const plan = readPlan(await searchParams);
  const packagePath = `/packages/${encodeURIComponent(id)}`;

  const user = await getCurrentUser();
  if (!user) redirect(withReturnPath("/login", `${packagePath}/book?${getPlanQuery(plan)}`));
  if (!user.isActive) return <InactiveNotice />;
  if (user.role !== "customer") {
    return (
      <MessagePage
        title="Only customers can request a booking"
        actions={<SwitchAccountButton returnTo={`${packagePath}/book?${getPlanQuery(plan)}`} />}
      >
        <p>
          You are logged in with {user.role === "admin" ? "an admin" : "a manager"} account. Log in with a customer
          account to book this package.
        </p>
      </MessagePage>
    );
  }

  const { data: item, error } = await serverGet(packagePath);
  if (error && NOT_FOUND_STATUSES.includes(error.status)) notFound();

  return (
    // Extra space on phones, so the total bar never covers the end of the page.
    <div className="page-x grid grid-cols-[minmax(0,1fr)] gap-6 pt-6 pb-28 md:pb-6 lg:py-10">
      <div>
        <Link href={packagePath} className={buttonVariants({ variant: "ghost", className: "-ml-4" })}>
          <ArrowLeft aria-hidden="true" />
          Back to the package
        </Link>
        <h1 className="mt-2 text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-[1.1]">Request a booking</h1>
        {item && <p className="mt-2 break-words text-muted-foreground">{item.name}</p>}
      </div>
      <BookingContent item={item} error={error} plan={plan} packagePath={packagePath} />
    </div>
  );
}

export default function BookPackagePage({ params, searchParams }) {
  return (
    <Suspense fallback={<Loading />}>
      <BookingRequest params={params} searchParams={searchParams} />
    </Suspense>
  );
}
