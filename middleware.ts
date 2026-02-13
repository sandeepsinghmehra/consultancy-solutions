import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const DEMO_AUTH_COOKIE = "demo_portal_session";

function isAccessRoute(pathname: string): boolean {
  return pathname === "/demo/access";
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!pathname.startsWith("/demo") || isAccessRoute(pathname)) {
    return NextResponse.next();
  }

  const hasSession = Boolean(request.cookies.get(DEMO_AUTH_COOKIE)?.value);
  if (hasSession) {
    return NextResponse.next();
  }

  const redirectUrl = new URL("/demo/access", request.url);
  redirectUrl.searchParams.set("next", `${pathname}${search}`);

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ["/demo/:path*"],
};
