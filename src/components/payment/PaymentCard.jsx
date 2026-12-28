import { cn } from "cn";

const TONES = {
  neutral: "bg-muted text-foreground",
  good: "bg-primary/10 text-primary",
  bad: "bg-destructive/8 text-destructive",
};

/** The one card of the payment pages. `children` are the actions. */
export function PaymentCard({ Icon, tone = "neutral", isSpinning = false, title, text, details, children }) {
  return (
    <section className="page-x py-10 lg:py-16">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center rounded-xl border bg-card p-6 text-center shadow-card md:p-8">
        <span className={cn("flex size-16 items-center justify-center rounded-full", TONES[tone])}>
          <Icon aria-hidden="true" className={cn("size-8", isSpinning && "animate-spin motion-reduce:animate-none")} />
        </span>
        <div role="status">
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-balance lg:text-3xl">{title}</h1>
          <p className="mt-2 text-balance text-muted-foreground">{text}</p>
        </div>
        {details}
        <div className="mt-6 flex w-full flex-col gap-3 empty:hidden sm:flex-row sm:justify-center">{children}</div>
      </div>
    </section>
  );
}
