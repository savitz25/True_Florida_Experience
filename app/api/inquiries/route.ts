import { NextResponse } from "next/server";
import { parseInquiry, saveInquiry } from "@/lib/inquiries";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the request as JSON." }, { status: 400 });
  }
  const parsed = parseInquiry(body);
  if ("error" in parsed) {
    const status = parsed.error === "Rejected." ? 400 : 422;
    return NextResponse.json({ error: parsed.error }, { status });
  }
  try {
    const id = await saveInquiry(parsed);
    return NextResponse.json({ ok: true, id });
  } catch (error) {
    const unavailable = error instanceof Error && error.message === "STORE_UNAVAILABLE";
    return NextResponse.json(
      {
        error: unavailable
          ? "The lodge book is not connected yet. Try again in a minute."
          : "The lodge book did not take the request. Try again in a minute.",
      },
      { status: unavailable ? 503 : 502 },
    );
  }
}
