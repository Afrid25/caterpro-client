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

function LoadedForm({ id, listPath }) {
  const categories = useApi("/categories");
  const item = useApi(id ? `/packages/${encodeURIComponent(id)}/manage` : null);
  const failed = [item, categories].find(({ error }) => error);

  if (failed) return <ErrorState error={failed.error} onRetry={failed.refetch} isRetrying={failed.isLoading} />;
  if (!categories.data || (id && !item.data)) return <RowsSkeleton count={4} />;
  return <PackageForm item={item.data} categories={categories.data} listPath={listPath} />;
}

/** The page for a new package, or for the package in the address. `listPath` is where it goes after saving. */
export function PackageEditor({ title, listPath = MY_PACKAGES_PATH }) {
  const { id } = useParams();
  // Next.js keeps a page alive after leaving it. A new key gives a fresh form on each visit.
  const { bfcacheId } = useRouter();

  return (
    <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,1fr)] gap-5">
      <Link href={listPath} className={buttonVariants({ variant: "ghost", className: "w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        All packages
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <Fragment key={bfcacheId}>
        <LoadedForm id={id} listPath={listPath} />
      </Fragment>
    </div>
  );
}
