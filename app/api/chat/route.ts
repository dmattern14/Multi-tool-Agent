import { NextRequest, NextResponse } from "next/server";
import { runAgent } from "@/lib/agent";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = body?.message;
    const sessionId: string = body?.sessionId ?? "default";

    if (!message || typeof message !== "string" || message.trim() === "") {
      return NextResponse.json(
        { error: "message is required and must be a non-empty string." },
        { status: 400 },
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY is not configured. Add it to .env.local." },
        { status: 503 },
      );
    }

    const { output } = await runAgent({ input: message.trim(), sessionId });

    return NextResponse.json({ reply: output, sessionId });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[/api/chat] error:", message);
    return NextResponse.json(
      { error: `Agent error: ${message}` },
      { status: 500 },
    );
  }
}
