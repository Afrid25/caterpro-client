import { CircleAlert } from "lucide-react";

/** Title, form and the link to the other auth page. */
export function AuthCard({ title, intro, footer, children }) {
  return (
    <div className="mx-auto w-full max-w-md">
      <h1 className="text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-[1.1]">{title}</h1>
      <p className="mt-3 text-muted-foreground">{intro}</p>
      <div className="mt-8">{children}</div>
      <p className="mt-6">{footer}</p>
    </div>
  );
}

export function FormAlert({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="flex items-start gap-3 rounded-lg bg-destructive/8 p-4">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
      {message}
    </p>
  );
}

export const authLinkStyles =
  "rounded-sm font-medium text-primary underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50";
