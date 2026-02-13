import { NextResponse } from "next/server";
import {
  createSignedDemoSession,
  DEMO_AUTH_COOKIE,
  getDemoAuthCookieOptions,
  sanitizeDemoPath,
  verifySignedDemoSession,
} from "@/lib/demo-auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const incomingSession = url.searchParams.get("session");
  const nextPath = sanitizeDemoPath(url.searchParams.get("next"));

  const verifiedSession = verifySignedDemoSession(incomingSession);
  if (!verifiedSession) {
    return NextResponse.redirect(new URL(`/demo/access?next=${encodeURIComponent(nextPath)}`, request.url));
  }

  const persistentSession = createSignedDemoSession(verifiedSession.clientName);
  const response = NextResponse.redirect(new URL(nextPath, request.url));

  response.cookies.set(DEMO_AUTH_COOKIE, persistentSession, getDemoAuthCookieOptions());

  return response;
}
