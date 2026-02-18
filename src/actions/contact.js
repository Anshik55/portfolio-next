"use server";

import { headers } from "next/headers";

// ─── In-memory rate limiter (resets on server restart) ──────────────────────
// Production alternative: Redis, Upstash, or database-backed rate limiting
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_SUBMISSIONS_PER_WINDOW = 5;

function checkRateLimit(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 });
    return { allowed: true, remaining: MAX_SUBMISSIONS_PER_WINDOW - 1 };
  }

  if (record.count >= MAX_SUBMISSIONS_PER_WINDOW) {
    const resetIn = Math.ceil((record.windowStart + RATE_LIMIT_WINDOW_MS - now) / 60000);
    return { allowed: false, resetInMinutes: resetIn };
  }

  record.count += 1;
  return { allowed: true, remaining: MAX_SUBMISSIONS_PER_WINDOW - record.count };
}

// ─── Sanitization: Strip HTML tags to prevent XSS in logs/emails ────────────
function sanitize(str) {
  return str.replace(/<[^>]*>/g, "").trim();
}

// ─── Validation ─────────────────────────────────────────────────────────────
function validateFields({ name, email, message }) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.trim().length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 254) {
    errors.email = "Email is too long.";
  }

  if (!message || message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.trim().length > 5000) {
    errors.message = "Message must be under 5000 characters.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

// ─── Email sender: Pluggable — swap for Resend/SendGrid/Nodemailer ──────────
// Set CONTACT_EMAIL_API env var to enable real email sending.
// Supported: "resend" (needs RESEND_API_KEY), "webhook" (needs WEBHOOK_URL)
async function sendNotification({ name, email, message, timestamp }) {
  const provider = process.env.CONTACT_EMAIL_API;

  if (provider === "resend" && process.env.RESEND_API_KEY) {
    // ─── Resend integration ─────────────────────────────────────────
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL || "thakuranshik5555@gmail.com",
        subject: `Portfolio Contact: ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br/>")}</p>
          <hr/>
          <p style="color:#888;font-size:12px">Sent at ${timestamp}</p>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Resend API error: ${err}`);
    }
    return { method: "resend" };
  }

  if (provider === "webhook" && process.env.WEBHOOK_URL) {
    // ─── Generic webhook (Slack, Discord, Zapier, etc.) ─────────────
    const res = await fetch(process.env.WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: `📧 New contact from ${name} (${email}):\n${message}`,
        name,
        email,
        message,
        timestamp,
      }),
    });

    if (!res.ok) throw new Error(`Webhook error: ${res.status}`);
    return { method: "webhook" };
  }

  // ─── Fallback: Server log only (development mode) ───────────────
  console.log("📧 Contact form submission (server-side):", {
    name,
    email,
    message,
    timestamp,
  });
  return { method: "log" };
}

// ─── Server Action: submitContact ───────────────────────────────────────────
// Runs exclusively on the server — the client never sees this code.
// Uses useActionState in the Contact component for progressive enhancement.
export async function submitContact(prevState, formData) {
  try {
    // Rate limiting using client IP from headers
    const headersList = await headers();
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      headersList.get("x-real-ip") ||
      "unknown";

    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Too many submissions. Please try again in ${rateCheck.resetInMinutes} minute(s).`,
      };
    }

    // Extract and sanitize
    const raw = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    const clean = {
      name: sanitize(raw.name || ""),
      email: sanitize(raw.email || ""),
      message: sanitize(raw.message || ""),
    };

    // Validate
    const fieldErrors = validateFields(clean);
    if (fieldErrors) {
      // Return the first error found (matches existing UI)
      const firstError = Object.values(fieldErrors)[0];
      return { success: false, error: firstError, fieldErrors };
    }

    // Send notification
    const timestamp = new Date().toISOString();
    const result = await sendNotification({ ...clean, timestamp });

    return {
      success: true,
      message: `Thanks ${clean.name}! Your message has been received.`,
      method: result.method,
      remaining: rateCheck.remaining,
    };
  } catch (err) {
    console.error("Contact form error:", err);
    return {
      success: false,
      error: "Something went wrong. Please try again or email directly.",
    };
  }
}
