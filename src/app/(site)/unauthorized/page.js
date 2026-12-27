import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SwitchAccountButton } from "@/components/auth/SwitchAccountButton";
import { MessagePage } from "@/components/shared/MessagePage";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { getSafeReturnPath, withReturnPath } from "@/lib/returnPath";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "No access | CaterPro" };

const ROLE_NAMES = { customer: "Customer", manager: "Manager", admin: "Admin" };

async function AccessNotice({ searchParams }) {
  const { from } = await searchParams;
  const wantedPath = getSafeReturnPath(from);
  const user = await getCurrentUser();
  if (!user) redirect(withReturnPath("/login", wantedPath));

  return (
    <MessagePage
      title="You do not have access to this page"
      actions={
        <>
          <Link href="/dashboard" className={buttonVariants()}>
            Go to my dashboard
          </Link>
          <SwitchAccountButton returnTo={wantedPath} />
        </>
      }
    >
      <p>This page is for another type of account.</p>
      <p className="mt-2">
        You are logged in as <strong className="font-semibold text-foreground">{user.email}</strong> (
        {ROLE_NAMES[user.role] ?? user.role}).
      </p>
    </MessagePage>
  );
}

export default function UnauthorizedPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="page-x py-14">
          <RowsSkeleton count={2} />
        </div>
      }
    >
      <AccessNotice searchParams={searchParams} />
    </Suspense>
  );
}
