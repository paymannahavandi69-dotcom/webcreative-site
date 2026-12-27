import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  getAdminCookieName,
  getClientIp,
  isAdminConfigured,
  sanitizeInput,
  signJwt,
  verifyAdminCredentials
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit("login:" + ip, 10, 15 * 60_000)) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 }
    );
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin credentials are not configured in .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const email = sanitizeInput(String(body.email || ""), 160);
    const password = String(body.password || "").slice(0, 200);

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signJwt({ sub: "admin", email: email.toLowerCase() }, 60 * 60 * 8);
    const res = NextResponse.json({ ok: true, email: email.toLowerCase() });

    res.cookies.set({
      name: getAdminCookieName(),
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
