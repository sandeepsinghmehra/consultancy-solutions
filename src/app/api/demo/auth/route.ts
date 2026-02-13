import { NextResponse } from "next/server";
import {
  createSignedDemoSession,
  DEMO_AUTH_COOKIE,
  getDemoAuthCookieOptions,
  isDemoAccessTokenValid,
  sanitizeDemoPath,
} from "@/lib/demo-auth";

export const runtime = "nodejs";

type AccessRequestBody = {
  token?: string;
  clientName?: string;
  nextPath?: string;
};

export async function POST(request: Request) {
  let payload: AccessRequestBody;

  try {
    payload = (await request.json()) as AccessRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!payload.token || !isDemoAccessTokenValid(payload.token)) {
    return NextResponse.json({ error: "Invalid token. Use the signed-demo token." }, { status: 401 });
  }

  const session = createSignedDemoSession(payload.clientName || "Enterprise Pilot Client");
  const redirectTo = sanitizeDemoPath(payload.nextPath);

  const response = NextResponse.json({ ok: true, redirectTo });
  response.cookies.set(DEMO_AUTH_COOKIE, session, getDemoAuthCookieOptions());

  return response;
}
