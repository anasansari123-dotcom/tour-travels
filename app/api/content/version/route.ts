import { NextResponse } from "next/server";
import { dbConfigured } from "@/lib/server/db";
import { getContentVersion } from "@/lib/server/content";

/**
 * Tiny endpoint polled by every open page: returns the content version, which changes
 * on each admin save. The browser reloads /api/content only when it changes.
 */
export async function GET() {
  if (!dbConfigured()) return NextResponse.json({ version: null }, { status: 503 });
  try {
    return NextResponse.json(
      { version: await getContentVersion() },
      // A few seconds of CDN caching keeps the database load flat however many visitors poll.
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=3, stale-while-revalidate=10" } }
    );
  } catch {
    return NextResponse.json({ version: null }, { status: 503 });
  }
}
