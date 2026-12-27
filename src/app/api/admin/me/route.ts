import { NextRequest, NextResponse } from "next/server";
import { getAdminCookieName, verifyJwt } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(getAdminCookieName())?.value;
  if (!token) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const payload = verifyJwt(token);
  if (!payload || payload.sub !== "admin") {
    return NextResponse.json({ ok: false, error: "Invalid or expired token" }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    email: payload.email,
    system: {
      groqConfigured: Boolean(
        process.env.GROQ_API_KEY && !process.env.GROQ_API_KEY.includes("اینجا")
      ),
      contactConfigured: Boolean(process.env.RESEND_API_KEY),
      groqModel: (process.env.GROQ_MODEL || "openai/gpt-oss-20b").replace(/^groq\//, "")
    }
  });
}
