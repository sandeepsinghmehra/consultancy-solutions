import { NextResponse } from "next/server";
import { createSignedDemoSession, sanitizeDemoPath } from "@/lib/demo-auth";

export const runtime = "nodejs";

type MagicLinkRequestBody = {
  clientName?: string;
  nextPath?: string;
};

export async function POST(request: Request) {
  let payload: MagicLinkRequestBody;

  try {
    payload = (await request.json()) as MagicLinkRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const sessionToken = createSignedDemoSession(
    payload.clientName || "Enterprise Pilot Client",
    60 * 15
  );
  const nextPath = sanitizeDemoPath(payload.nextPath);
  const magicLink = `/api/demo/claim?session=${encodeURIComponent(sessionToken)}&next=${encodeURIComponent(nextPath)}`;

  return NextResponse.json({ ok: true, magicLink });
}
