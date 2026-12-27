import { Suspense } from "react";
import { redirect } from "next/navigation";
import { withReturnPath } from "@/lib/returnPath";
import { getCurrentUser } from "@/lib/session";
import { NoticePage } from "./NoticePage";

function GateSkeleton() {
  return (
    <div role="status" className="page-x py-14">
      <span className="sr-only">Loading</span>
      <div className="h-10 w-56 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
    </div>
  );
}

async function CheckedContent({ role, children }) {
  const user = await getCurrentUser();

  if (!user) redirect(withReturnPath("/login", `/dashboard/${role}`));
  if (!user.isActive) {
    return (
      <NoticePage title="Your account is not active">
        An admin has turned this account off. Contact CaterPro if you think this is a mistake.
      </NoticePage>
    );
  }
  if (user.role !== role) redirect("/unauthorized");

  return children;
}

/** Wrap a role's layout in this. It reads the real session on the server. */
export function RoleGate({ role, children }) {
  return (
    <Suspense fallback={<GateSkeleton />}>
      <CheckedContent role={role}>{children}</CheckedContent>
    </Suspense>
  );
}
