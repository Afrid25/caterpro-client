"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { PackageForm } from "./PackageForm";
import { MY_PACKAGES_PATH } from "./packagePaths";

function LoadedForm({ id }) {
  const categories = useApi("/categories");
  const item = useApi(id ? `/packages/${encodeURIComponent(id)}/manage` : null);
  const failed = [item, categories].find(({ error }) => error);

  if (failed) return <ErrorState error={failed.error} onRetry={failed.refetch} isRetrying={failed.isLoading} />;
  if (!categories.data || (id && !item.data)) return <RowsSkeleton count={4} />;
  return <PackageForm item={item.data} categories={categories.data} />;
}

/** The page for a new package, or for the package in the address. */
export function PackageEditor({ title }) {
  const { id } = useParams();
  // Next.js keeps a page alive after leaving it. A new key gives a fresh form on each visit.
  const { bfcacheId } = useRouter();

  return (
    <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,1fr)] gap-5">
      <Link href={MY_PACKAGES_PATH} className={buttonVariants({ variant: "ghost", className: "w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        All packages
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <Fragment key={bfcacheId}>
        <LoadedForm id={id} />
      </Fragment>
    </div>
  );
}
