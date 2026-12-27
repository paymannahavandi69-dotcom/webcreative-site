import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  sanitizeInput
} from "@/lib/auth";

export const runtime = "nodejs";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit("contact:" + ip, 5, 10 * 60_000)) {
    return NextResponse.json(
      { error: "Too many inquiries sent. Please wait a few minutes or email directly." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();

    const fullName = sanitizeInput(String(body.fullName || ""), 120);
    const email = sanitizeInput(String(body.email || ""), 160);
    const company = sanitizeInput(String(body.company || ""), 160);
    const service = sanitizeInput(String(body.service || ""), 120);
    const budget = sanitizeInput(String(body.budget || ""), 120);
    const description = sanitizeInput(String(body.description || ""), 4000);
    const honeypot = sanitizeInput(String(body.website || ""), 120);

    // Silent bot trap
    if (honeypot) {
      return NextResponse.json({ sent: true, configured: true });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || !emailRegex.test(email) || description.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid name, email address, and detailed description." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "paymannahavandi69@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "WebCreative Contact <onboarding@resend.dev>";

    // Honest unconfigured state: never fake success
    if (!resendKey) {
      return NextResponse.json({
        sent: false,
        configured: false,
        message:
          "RESEND_API_KEY is not configured on this server. Use direct email or configure the free Resend API key."
      });
    }

    const htmlBody =
      "<h2>New Project Inquiry — WebCreative</h2>" +
      "<p><strong>Name:</strong> " + escapeHtml(fullName) + "</p>" +
      "<p><strong>Email:</strong> " + escapeHtml(email) + "</p>" +
      "<p><strong>Company:</strong> " + escapeHtml(company || "N/A") + "</p>" +
      "<p><strong>Service:</strong> " + escapeHtml(service || "N/A") + "</p>" +
      "<p><strong>Budget:</strong> " + escapeHtml(budget || "N/A") + "</p>" +
      "<hr/><p><strong>Project Description:</strong></p><p>" +
      escapeHtml(description).replace(/\n/g, "<br/>") +
      "</p>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + resendKey
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: "WebCreative Project Inquiry: " + service,
        html: htmlBody
      })
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      return NextResponse.json(
        {
          error:
            "Email provider rejected the request. Please use direct email fallback. " +
            errText.slice(0, 140)
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ sent: true, configured: true });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
