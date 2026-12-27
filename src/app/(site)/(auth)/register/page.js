import { Suspense } from "react";
import Link from "next/link";
import { AuthCard, authLinkStyles } from "@/components/auth/AuthCard";
import { AuthFormSkeleton } from "@/components/auth/AuthFormSkeleton";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getSafeReturnPath, withReturnPath } from "@/lib/returnPath";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Register | CaterPro" };

const FIELD_COUNT = 6;

async function RegisterSection({ searchParams }) {
  const returnTo = getSafeReturnPath((await searchParams).returnTo);
  await redirectIfLoggedIn(returnTo);

  return (
    <AuthCard
      title="Create your account"
      intro="Request a package, follow your booking and pay online after the event."
      footer={
        <>
          Already registered?{" "}
          <Link href={withReturnPath("/login", returnTo)} className={authLinkStyles}>
            Log in
          </Link>
        </>
      }
    >
      <RegisterForm returnTo={returnTo} />
    </AuthCard>
  );
}

export default function RegisterPage({ searchParams }) {
  return (
    <Suspense fallback={<AuthFormSkeleton fields={FIELD_COUNT} />}>
      <RegisterSection searchParams={searchParams} />
    </Suspense>
  );
}
