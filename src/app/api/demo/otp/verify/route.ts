import { NextResponse } from "next/server";
import {
  createSignedDemoSession,
  DEMO_AUTH_COOKIE,
  getDemoAuthCookieOptions,
  sanitizeDemoPath,
} from "@/lib/demo-auth";
import { consumeDemoOtpChallenge } from "@/lib/demo-otp-store";

export const runtime = "nodejs";

type OtpVerifyBody = {
  email?: string;
  otp?: string;
  nextPath?: string;
};

export async function POST(request: Request) {
  let payload: OtpVerifyBody;

  try {
    payload = (await request.json()) as OtpVerifyBody;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = payload.email?.trim() ?? "";
  const otp = payload.otp?.trim() ?? "";

  if (!email || otp.length < 4) {
    return NextResponse.json({ error: "Email and OTP are required." }, { status: 400 });
  }

  const challenge = consumeDemoOtpChallenge({ email, otp });
  if (!challenge) {
    return NextResponse.json({ error: "Invalid or expired OTP code." }, { status: 401 });
  }

  const redirectTo = sanitizeDemoPath(payload.nextPath || challenge.nextPath);
  const session = createSignedDemoSession(challenge.clientName);
  const response = NextResponse.json({ ok: true, redirectTo });
  response.cookies.set(DEMO_AUTH_COOKIE, session, getDemoAuthCookieOptions());

  return response;
}
