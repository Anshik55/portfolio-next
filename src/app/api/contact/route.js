// ─── API Route: POST /api/contact ──────────────────────────────────────────────
// Demonstrates Next.js Route Handlers — a REST API endpoint alongside Server Actions.
// In production, this could be used by external services or mobile apps.

import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate
    if (!name || name.trim().length < 2) {
      return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }
    if (!message || message.trim().length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }

    // Log to server (in production: email, database, webhook)
    console.log("📧 API Contact Route:", {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: `Thanks ${name.trim()}! Your message has been received via API route.`,
    });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: "Contact API is running",
    methods: ["POST"],
    fields: ["name", "email", "message"],
  });
}
