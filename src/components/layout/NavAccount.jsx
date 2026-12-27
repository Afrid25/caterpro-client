import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { UserMenu } from "./UserMenu";

/** Right side of the navbar: skeleton, profile menu, or Login and Register. */
export function NavAccount({ user = null, isLoading = false, onLogout }) {
  if (isLoading) {
    return (
      <span role="status" className="flex size-11 items-center justify-center">
        <span className="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none" />
        <span className="sr-only">Loading account</span>
      </span>
    );
  }

  if (user) return <UserMenu user={user} onLogout={onLogout} />;

  return (
    <div className="flex items-center gap-2">
      <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
        Login
      </Link>
      <Link href="/register" className={buttonVariants()}>
        Register
      </Link>
    </div>
  );
}
