import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

/** A page with one message and a way out. `actions` come before the button to Home. */
export function MessagePage({ title, children, actions }) {
  return (
    <section className="page-x py-14 lg:py-22">
      <h1 className="text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-[1.1]">{title}</h1>
      <div className="mt-3 max-w-xl break-words text-muted-foreground">{children}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        {actions}
        <Link href="/" className={buttonVariants({ variant: actions ? "outline" : "default" })}>
          Go to Home
        </Link>
      </div>
    </section>
  );
}
