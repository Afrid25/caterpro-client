import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { withReturnPath } from "@/lib/returnPath";

/** Quick check for a cookie only. `RoleGate` and Express do the real checks. */
export function proxy(request) {
  if (getSessionCookie(request)) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  return NextResponse.redirect(new URL(withReturnPath("/login", `${pathname}${search}`), request.url));
}

export const config = {
  matcher: ["/dashboard/:path*", "/packages/:id/book", "/payment/:path*"],
};
