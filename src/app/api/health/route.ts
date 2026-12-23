import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "thalivoryn-grove-web",
      phase: "phase-2-mvp",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
