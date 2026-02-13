import { NextResponse } from "next/server";
import {
  createSignedDemoSession,
  DEMO_AUTH_COOKIE,
  getDemoAuthCookieOptions,
  isDemoAccessTokenValid,
  sanitizeDemoPath,
} from "@/lib/demo-auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  const clientName = url.searchParams.get("clientName") ?? "Enterprise Pilot Client";
  const nextPath = sanitizeDemoPath(url.searchParams.get("next"));

  if (!token || !isDemoAccessTokenValid(token)) {
    return NextResponse.redirect(new URL(`/demo/access?next=${encodeURIComponent(nextPath)}`, request.url));
  }

  const session = createSignedDemoSession(clientName);
  const response = NextResponse.redirect(new URL(nextPath, request.url));
  response.cookies.set(DEMO_AUTH_COOKIE, session, getDemoAuthCookieOptions());

  return response;
}
