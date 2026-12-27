import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

function StepLink({ href, children }) {
  const styles = buttonVariants({ variant: "outline" });
  if (!href) {
    return (
      <span aria-disabled="true" className={cn(styles, "pointer-events-none opacity-50")}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}

/** `meta` comes from a paged list. `getHref(page)` gives the address, so Back works. */
export function Pagination({ meta, getHref }) {
  if (!meta || meta.totalPages <= 1) return null;
  const { page, totalPages } = meta;

  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-3 sm:justify-center">
      <StepLink href={page > 1 ? getHref(page - 1) : null}>
        <ChevronLeft aria-hidden="true" />
        Previous
      </StepLink>
      <p aria-current="page" className="text-sm font-medium">
        Page {page} of {totalPages}
      </p>
      <StepLink href={page < totalPages ? getHref(page + 1) : null}>
        Next
        <ChevronRight aria-hidden="true" />
      </StepLink>
    </nav>
  );
}
