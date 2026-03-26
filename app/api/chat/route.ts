import { NextResponse } from "next/server";

/**
 * Stub — full agent integration in phase 4.
 */
export async function POST() {
  return NextResponse.json(
    { error: "Not implemented — agent API ships in phase 4." },
    { status: 501 },
  );
}
