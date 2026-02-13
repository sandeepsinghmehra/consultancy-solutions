import { NextResponse } from "next/server";
import { getDashboardMockPayload, simulateMockLatency } from "@/lib/demo-mock-db";

export const runtime = "nodejs";

export async function GET() {
  await simulateMockLatency();

  return NextResponse.json({
    ok: true,
    payload: getDashboardMockPayload(),
  });
}
