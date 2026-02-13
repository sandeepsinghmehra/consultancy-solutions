import { NextResponse } from "next/server";
import { issueDemoOtpChallenge } from "@/lib/demo-otp-store";
import { sanitizeDemoPath } from "@/lib/demo-auth";

export const runtime = "nodejs";

type OtpSendBody = {
  email?: string;
  clientName?: string;
  nextPath?: string;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: OtpSendBody;

  try {
    payload = (await request.json()) as OtpSendBody;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = payload.email?.trim() ?? "";
  const clientName = payload.clientName?.trim() || "Enterprise Pilot Client";
  const nextPath = sanitizeDemoPath(payload.nextPath);

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid business email." }, { status: 400 });
  }

  const challenge = issueDemoOtpChallenge({
    email,
    clientName,
    nextPath,
  });

  return NextResponse.json({
    ok: true,
    maskedEmail: challenge.maskedEmail,
    expiresInSeconds: challenge.expiresInSeconds,
    ...(process.env.NODE_ENV !== "production" ? { otpPreviewCode: challenge.code } : {}),
  });
}
