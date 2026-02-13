import { NextResponse } from "next/server";
import { clearDemoAuthCookieOptions, DEMO_AUTH_COOKIE } from "@/lib/demo-auth";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(DEMO_AUTH_COOKIE, "", clearDemoAuthCookieOptions());
  return response;
}
