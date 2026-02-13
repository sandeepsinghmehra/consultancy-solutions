import { NextResponse } from "next/server";
import {
  getMockDataset,
  getSeededMockDb,
  simulateMockLatency,
  type MockDatasetKey,
} from "@/lib/demo-mock-db";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{
    dataset: string;
  }>;
};

function isDatasetKey(value: string): value is Exclude<MockDatasetKey, "dashboard" | "solutions"> {
  return value in getSeededMockDb();
}

export async function GET(_: Request, context: RouteContext) {
  const params = await context.params;
  const dataset = params.dataset;

  if (!isDatasetKey(dataset)) {
    return NextResponse.json({ error: "Unknown mock dataset." }, { status: 404 });
  }

  await simulateMockLatency();

  return NextResponse.json({
    ok: true,
    dataset,
    payload: getMockDataset(dataset),
  });
}
