import { NextResponse, type NextRequest } from "next/server";
import { isAdmin } from "@/lib/server/auth";
import {
  getAllContent, removeItem, replaceAll, resetToDefaults, RESOURCES, SANITIZE, sanitizeSettings, saveSettings, upsertItem, type ResourceName,
} from "@/lib/server/content";
import { deleteEnquiry, EnquiryError, listEnquiries, updateEnquiry } from "@/lib/server/enquiries";

/**
 * Admin API (login required):
 *   GET    /api/admin/content                   everything, drafts included
 *   GET    /api/admin/enquiries                 enquiry inbox
 *   PATCH  /api/admin/enquiries                 { id, status?, adminNote? }
 *   DELETE /api/admin/enquiries?id=…
 *   PUT    /api/admin/settings                  settings object
 *   PUT    /api/admin/packages|destinations|reviews     { item, originalKey? }
 *   DELETE /api/admin/packages|destinations|reviews?key=…
 *   POST   /api/admin/packages|destinations|reviews     { action: "replaceAll", items } | { action: "reset" }
 */
type Ctx = { params: Promise<{ resource: string }> };

const deny = () => NextResponse.json({ error: "Please log in again." }, { status: 401 });
const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });
const isResource = (r: string): r is ResourceName => (RESOURCES as string[]).includes(r);

function fail(e: unknown) {
  if (e instanceof EnquiryError) return bad(e.message, e.status);
  const msg = e instanceof Error ? e.message : "Error";
  console.error("[admin]", msg);
  // Validation messages are safe to show; database errors get a generic message.
  if (/required|Invalid|already used|WhatsApp/.test(msg)) return bad(msg);
  return bad("Could not reach the database. Please try again.", 503);
}

export async function GET(req: NextRequest, { params }: Ctx) {
  if (!isAdmin(req)) return deny();
  const { resource } = await params;
  try {
    if (resource === "content") return NextResponse.json(await getAllContent(), { headers: { "Cache-Control": "no-store" } });
    if (resource === "enquiries") return NextResponse.json({ enquiries: await listEnquiries() }, { headers: { "Cache-Control": "no-store" } });
    return bad("Not found", 404);
  } catch (e) {
    return fail(e);
  }
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  if (!isAdmin(req)) return deny();
  const { resource } = await params;
  try {
    const body = await req.json();
    if (resource === "settings") {
      const s = sanitizeSettings(body ?? {});
      await saveSettings(s);
      return NextResponse.json({ ok: true, settings: s });
    }
    if (!isResource(resource)) return bad("Not found", 404);
    const item = SANITIZE[resource](body?.item ?? {});
    const originalKey = typeof body?.originalKey === "string" ? body.originalKey : undefined;
    await upsertItem(resource, item, originalKey);
    return NextResponse.json({ ok: true, item });
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  if (!isAdmin(req)) return deny();
  const { resource } = await params;
  const key = req.nextUrl.searchParams.get("key") ?? req.nextUrl.searchParams.get("id") ?? "";
  if (!key) return bad("Missing key");
  try {
    if (resource === "enquiries") await deleteEnquiry(key);
    else if (isResource(resource)) await removeItem(resource, key);
    else return bad("Not found", 404);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  if (!isAdmin(req)) return deny();
  const { resource } = await params;
  if (resource !== "enquiries") return bad("Not found", 404);
  try {
    const body = await req.json();
    await updateEnquiry(String(body?.id ?? ""), { status: body?.status, adminNote: body?.adminNote });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: NextRequest, { params }: Ctx) {
  if (!isAdmin(req)) return deny();
  const { resource } = await params;
  if (!isResource(resource)) return bad("Not found", 404);
  try {
    const body = await req.json();
    if (body?.action === "reset") {
      await resetToDefaults(resource);
    } else if (body?.action === "replaceAll" && Array.isArray(body.items)) {
      const items = body.items.map((x: Record<string, unknown>) => SANITIZE[resource](x ?? {}));
      await replaceAll(resource, items);
    } else {
      return bad("Unknown action");
    }
    const all = await getAllContent();
    return NextResponse.json({ ok: true, items: all[resource] });
  } catch (e) {
    return fail(e);
  }
}
