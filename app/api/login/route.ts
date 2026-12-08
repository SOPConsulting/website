import { NextResponse } from "next/server";
import { GATE_COOKIE, gateToken, safeEqual } from "@/lib/gate";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const expected = process.env.SITE_PASSWORD;
  if (!expected) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const body = await req.json().catch(() => ({}));
  const given = typeof body.password === "string" ? body.password : "";
  // Small delay to slow down guessing.
  await new Promise((r) => setTimeout(r, 400));
  if (!safeEqual(given, expected)) return NextResponse.json({ error: "wrong" }, { status: 401 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(GATE_COOKIE, await gateToken(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
