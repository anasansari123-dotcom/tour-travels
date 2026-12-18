import { NextResponse, type NextRequest } from "next/server";
import { clientIp } from "@/lib/server/auth";
import { dbConfigured } from "@/lib/server/db";
import { EnquiryError, notifyByEmail, parseEnquiry, saveEnquiry } from "@/lib/server/enquiries";

/** Receives every website form: validates, filters spam, saves to MongoDB and emails ROAMRAHI. */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Spam traps: a hidden field real visitors never fill, and forms sent faster than a person can type.
  const startedAt = Number(body.startedAt);
  if (body.website || (Number.isFinite(startedAt) && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  if (!dbConfigured()) return NextResponse.json({ ok: false, error: "Enquiry storage is not configured." }, { status: 503 });

  try {
    const enquiry = parseEnquiry(body);
    const { id, duplicate } = await saveEnquiry(enquiry, clientIp(req));
    if (!duplicate) {
      try {
        await notifyByEmail(id, enquiry);
      } catch (e) {
        // The enquiry is already saved in the admin inbox; email is a convenience.
        console.error("[enquiries] email notification failed:", e instanceof Error ? e.message : e);
      }
    }
    return NextResponse.json({ ok: true, id, duplicate });
  } catch (e) {
    if (e instanceof EnquiryError) return NextResponse.json({ ok: false, error: e.message }, { status: e.status });
    console.error("[enquiries] save failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "Could not save the enquiry." }, { status: 503 });
  }
}
