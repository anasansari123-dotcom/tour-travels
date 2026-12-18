import { NextResponse, type NextRequest } from "next/server";
import {
  adminConfigured, checkPassword, clearLoginFailures, clientIp, createSession, isAdmin, loginBlocked, recordLoginFailure, SESSION_COOKIE,
} from "@/lib/server/auth";

/** Is the visitor logged in as admin? */
export async function GET(req: NextRequest) {
  return NextResponse.json({ admin: adminConfigured() && isAdmin(req), configured: adminConfigured() });
}

/** Log in with the admin password. */
export async function POST(req: NextRequest) {
  if (!adminConfigured()) return NextResponse.json({ error: "ADMIN_PASSWORD is not set on the server." }, { status: 503 });
  const ip = clientIp(req);
  if (loginBlocked(ip)) return NextResponse.json({ error: "Too many wrong attempts. Try again in 15 minutes." }, { status: 429 });
  let password = "";
  try {
    const body = await req.json();
    password = typeof body.password === "string" ? body.password : "";
  } catch {}
  if (!checkPassword(password)) {
    recordLoginFailure(ip);
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }
  clearLoginFailures(ip);
  const s = createSession();
  const res = NextResponse.json({ admin: true });
  res.cookies.set(SESSION_COOKIE, s.value, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: s.maxAge,
  });
  return res;
}

/** Log out. */
export async function DELETE() {
  const res = NextResponse.json({ admin: false });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
