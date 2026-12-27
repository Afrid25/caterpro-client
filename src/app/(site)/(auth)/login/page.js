import { Suspense } from "react";
import Link from "next/link";
import { AuthCard, authLinkStyles } from "@/components/auth/AuthCard";
import { AuthFormSkeleton } from "@/components/auth/AuthFormSkeleton";
import { LoginForm } from "@/components/auth/LoginForm";
import { getGoogleErrorMessage } from "@/lib/authErrors";
import { getSafeReturnPath, withReturnPath } from "@/lib/returnPath";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Login | CaterPro" };

const FIELD_COUNT = 2;

async function LoginSection({ searchParams }) {
  const { returnTo: requestedPath, error } = await searchParams;
  const returnTo = getSafeReturnPath(requestedPath);
  await redirectIfLoggedIn(returnTo);

  return (
    <AuthCard
      title="Welcome back"
      intro="Log in to see your bookings and send new requests."
      footer={
        <>
          New to CaterPro?{" "}
          <Link href={withReturnPath("/register", returnTo)} className={authLinkStyles}>
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm returnTo={returnTo} googleError={getGoogleErrorMessage(error)} />
    </AuthCard>
  );
}

export default function LoginPage({ searchParams }) {
  return (
    <Suspense fallback={<AuthFormSkeleton fields={FIELD_COUNT} />}>
      <LoginSection searchParams={searchParams} />
    </Suspense>
  );
}
