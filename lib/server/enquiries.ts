import { createHash } from "node:crypto";
import { ObjectId, type Document } from "mongodb";
import nodemailer from "nodemailer";
import { getDb } from "./db";
import type { Enquiry, EnquiryKind, EnquiryStatus } from "../types";
import { ENQUIRY_FIELD_LABELS } from "../enquiry-fields";

export const KINDS: EnquiryKind[] = ["contact", "custom", "circle", "trip"];
export const STATUSES: EnquiryStatus[] = ["new", "contacted", "booked", "closed", "spam"];

const KIND_LABEL: Record<EnquiryKind, string> = {
  contact: "Contact Us",
  custom: "Customise Your Trip",
  circle: "Travel Circle",
  trip: "Package enquiry",
};

let indexesReady = false;
async function coll() {
  const db = await getDb();
  const c = db.collection("enquiries");
  if (!indexesReady) {
    await Promise.all([
      c.createIndex({ createdAt: -1 }),
      c.createIndex({ clientId: 1 }, { unique: true, sparse: true }),
      c.createIndex({ ipHash: 1, createdAt: -1 }),
      c.createIndex({ fingerprint: 1, createdAt: -1 }),
    ]);
    indexesReady = true;
  }
  return c;
}

const hash = (s: string) => createHash("sha256").update(s).digest("hex");

export class EnquiryError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export interface IncomingEnquiry {
  kind: EnquiryKind;
  trip?: string;
  page?: string;
  fields: Record<string, string>;
  clientId?: string;
}

/** Validate and clean the posted form. Only known fields for the form kind are kept. */
export function parseEnquiry(body: unknown): IncomingEnquiry {
  if (!body || typeof body !== "object") throw new EnquiryError("Invalid request");
  const b = body as Record<string, unknown>;
  const kind = b.kind as EnquiryKind;
  if (!KINDS.includes(kind)) throw new EnquiryError("Unknown form");
  const raw = (b.fields && typeof b.fields === "object" ? b.fields : {}) as Record<string, unknown>;
  const allowed = ENQUIRY_FIELD_LABELS;
  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!(k in allowed)) continue;
    if (typeof v !== "string" && typeof v !== "number" && typeof v !== "boolean") continue;
    const s = String(v).trim().slice(0, k === "notes" ? 2000 : 200);
    if (s) fields[k] = s;
  }
  if (!fields.name || fields.name.length < 2) throw new EnquiryError("Please enter your name.");
  const digits = (fields.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) throw new EnquiryError("Please enter a valid 10-digit mobile number.");
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) throw new EnquiryError("Please enter a valid email address.");
  for (const n of ["adults", "children", "travellers"]) {
    if (fields[n] && !/^\d{1,3}$/.test(fields[n])) throw new EnquiryError("Please enter numbers of travellers as whole numbers.");
  }
  const clientId = typeof b.clientId === "string" && /^[A-Za-z0-9-]{8,64}$/.test(b.clientId) ? b.clientId : undefined;
  return {
    kind,
    trip: typeof b.trip === "string" ? b.trip.trim().slice(0, 200) || undefined : undefined,
    page: typeof b.page === "string" ? b.page.slice(0, 200) : undefined,
    fields,
    clientId,
  };
}

/**
 * Save an enquiry. Protection against spam and duplicates:
 * - clientId (one per form fill) is unique, so a double click or retry is stored once;
 * - the same phone + form + details within 10 minutes is treated as a duplicate;
 * - at most 6 enquiries per visitor (hashed IP) per 10 minutes.
 */
export async function saveEnquiry(e: IncomingEnquiry, ip: string): Promise<{ id: string; duplicate: boolean }> {
  const c = await coll();
  const since = new Date(Date.now() - 10 * 60_000);
  if (e.clientId) {
    const prev = await c.findOne({ clientId: e.clientId }, { projection: { _id: 1 } });
    if (prev) return { id: String(prev._id), duplicate: true };
  }
  const fingerprint = hash(JSON.stringify([e.kind, e.trip ?? "", e.fields]));
  const dup = await c.findOne({ fingerprint, createdAt: { $gte: since } }, { projection: { _id: 1 } });
  if (dup) return { id: String(dup._id), duplicate: true };
  const ipHash = hash(`${ip}:${process.env.ADMIN_SESSION_SECRET ?? "rr"}`);
  if ((await c.countDocuments({ ipHash, createdAt: { $gte: since } })) >= 6) {
    throw new EnquiryError("Too many enquiries in a short time. Please try again in a few minutes or message us on WhatsApp.", 429);
  }
  const doc = {
    kind: e.kind, trip: e.trip, page: e.page, fields: e.fields, status: "new" as EnquiryStatus,
    clientId: e.clientId, fingerprint, ipHash, createdAt: new Date(), notified: false,
  };
  try {
    const res = await c.insertOne(doc);
    return { id: String(res.insertedId), duplicate: false };
  } catch (err) {
    if ((err as { code?: number }).code === 11000) return { id: "", duplicate: true };
    throw err;
  }
}

export function enquiryText(e: Pick<Enquiry, "kind" | "trip" | "fields" | "page">) {
  const lines = [`Form: ${KIND_LABEL[e.kind]}`];
  if (e.trip) lines.push(`Package / trip: ${e.trip}`);
  for (const [k, v] of Object.entries(e.fields)) lines.push(`${ENQUIRY_FIELD_LABELS[k] ?? k}: ${v}`);
  if (e.page) lines.push(`Sent from: ${e.page}`);
  return lines.join("\n");
}

/** Email the enquiry to ROAMRAHI when Gmail SMTP is configured (SMTP_USER + SMTP_PASS). */
export async function notifyByEmail(id: string, e: IncomingEnquiry) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return false;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user, pass },
  });
  const subject = `New ${KIND_LABEL[e.kind]} enquiry${e.trip ? `: ${e.trip}` : e.fields.destination ? `: ${e.fields.destination}` : ""} — ${e.fields.name}`;
  await transport.sendMail({
    from: `"ROAMRAHI website" <${user}>`,
    to: process.env.ENQUIRY_NOTIFY_TO || user,
    replyTo: e.fields.email || undefined,
    subject: subject.slice(0, 200),
    text: `${enquiryText(e)}\n\nOpen the admin panel to manage this enquiry (ID ${id}).`,
  });
  const c = await coll();
  if (ObjectId.isValid(id)) await c.updateOne({ _id: new ObjectId(id) }, { $set: { notified: true } });
  return true;
}

/* ---------------- admin ---------------- */

function toEnquiry(d: Document): Enquiry {
  return {
    id: String(d._id), kind: d.kind, trip: d.trip, page: d.page, fields: d.fields ?? {}, status: d.status ?? "new",
    adminNote: d.adminNote, notified: d.notified, createdAt: (d.createdAt as Date).toISOString(),
  };
}

export async function listEnquiries(limit = 500): Promise<Enquiry[]> {
  const c = await coll();
  const docs = await c.find({}, { projection: { fingerprint: 0, ipHash: 0, clientId: 0 } }).sort({ createdAt: -1 }).limit(limit).toArray();
  return docs.map(toEnquiry);
}

export async function updateEnquiry(id: string, patch: { status?: string; adminNote?: string }) {
  if (!ObjectId.isValid(id)) throw new EnquiryError("Invalid id");
  const set: Record<string, string> = {};
  if (patch.status !== undefined) {
    if (!STATUSES.includes(patch.status as EnquiryStatus)) throw new EnquiryError("Invalid status");
    set.status = patch.status;
  }
  if (patch.adminNote !== undefined) set.adminNote = String(patch.adminNote).slice(0, 2000);
  const c = await coll();
  await c.updateOne({ _id: new ObjectId(id) }, { $set: { ...set, updatedAt: new Date() } });
}

export async function deleteEnquiry(id: string) {
  if (!ObjectId.isValid(id)) throw new EnquiryError("Invalid id");
  const c = await coll();
  await c.deleteOne({ _id: new ObjectId(id) });
}
