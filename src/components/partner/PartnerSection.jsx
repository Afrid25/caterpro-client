import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { ErrorState } from "@/components/shared/ErrorState";
import { buttonVariants } from "@/components/ui/button";
import { createServiceError } from "@/lib/apiError";
import { withReturnPath } from "@/lib/returnPath";
import { getCurrentUser } from "@/lib/session";
import { PartnerApplication } from "./PartnerApplication";

const PAGE_PATH = "/become-a-partner";

function LoginFirst() {
  return (
    <div className="rounded-xl border p-6 md:p-8">
      <h2 className="text-2xl font-bold tracking-tight">First, you need an account</h2>
      <p className="mt-2 text-muted-foreground">
        Register or log in. You come back to this page to fill in the form.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={withReturnPath("/register", PAGE_PATH)} className={buttonVariants()}>
          Register
        </Link>
        <Link href={withReturnPath("/login", PAGE_PATH)} className={buttonVariants({ variant: "outline" })}>
          Log in
        </Link>
      </div>
    </div>
  );
}

function AlreadyInside({ role }) {
  return (
    <div className="rounded-xl border p-6 md:p-8">
      <h2 className="text-2xl font-bold tracking-tight">
        {role === "manager" ? "You are already a partner" : "You are an admin"}
      </h2>
      <p className="mt-2 text-muted-foreground">There is nothing to apply for. Your work is in the dashboard.</p>
      <Link href="/dashboard" className={buttonVariants({ className: "mt-6" })}>
        Open dashboard
      </Link>
    </div>
  );
}

async function loadUser() {
  try {
    return { user: await getCurrentUser() };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Session check failed", error);
    const { message, status } = createServiceError();
    return { error: { message, status } };
  }
}

/** Picks what this visitor sees. Express checks the role again when the form is sent. */
export async function PartnerSection() {
  const { user, error } = await loadUser();

  if (error) return <ErrorState error={error} />;
  if (!user) return <LoginFirst />;
  if (user.role !== "customer") return <AlreadyInside role={user.role} />;
  return <PartnerApplication />;
}
