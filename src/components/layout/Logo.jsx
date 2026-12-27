import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

export function Logo({ className }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <Image
        src="/logo/caterpro-logo.png"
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
