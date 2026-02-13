import { NextResponse } from "next/server";
import { getSeededMockDb } from "@/lib/demo-mock-db";

export const runtime = "nodejs";

export async function GET() {
  const db = getSeededMockDb();

  return NextResponse.json({
    ok: true,
    datasets: Object.keys(db),
    mode: "read-only",
  });
}
