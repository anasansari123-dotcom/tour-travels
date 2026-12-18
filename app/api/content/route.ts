import { NextResponse } from "next/server";
import { dbConfigured } from "@/lib/server/db";
import { getAllContent, publicView } from "@/lib/server/content";

/** Public website content (published trips, destinations, reviews and contact settings). */
export async function GET() {
  if (!dbConfigured()) return NextResponse.json({ source: "defaults" }, { status: 503 });
  try {
    const content = publicView(await getAllContent());
    return NextResponse.json(
      { source: "db", ...content },
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=20, stale-while-revalidate=120" } }
    );
  } catch (e) {
    console.error("[content] database error:", e instanceof Error ? e.message : e);
    return NextResponse.json({ source: "defaults" }, { status: 503 });
  }
}
