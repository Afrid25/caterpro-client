import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

/** `isOnDark` picks the version with white letters, for charcoal backgrounds. */
export function Logo({ className, isOnDark = false, onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <Image
        src={isOnDark ? "/logo/logo-on-dark.png" : "/logo/logo-on-light.png"}
        alt="CaterPro home"
        width={480}
        height={209}
        sizes="120px"
        loading="eager"
        className="h-12 w-auto"
      />
    </Link>
  );
}
