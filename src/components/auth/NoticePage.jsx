import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

/** A page with one message and a way out. */
export function NoticePage({ title, children }) {
  return (
    <section className="page-x py-14 lg:py-22">
      <h1 className="text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-[1.1]">{title}</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{children}</p>
      <Link href="/" className={buttonVariants({ className: "mt-6" })}>
        Go to Home
      </Link>
    </section>
  );
}
