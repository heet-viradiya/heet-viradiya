import { Resend } from "resend";
import { PROFILE } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeLine(value: unknown): string {
  return typeof value === "string"
    ? value.replace(/[\r\n]+/g, " ").trim()
    : "";
}

function normalizeMessage(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replaceAll("\n", "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #14181b; max-width: 600px; margin: 0 auto; padding: 24px; background: #faf6eb; border: 1px solid #e5dfcf; border-radius: 16px;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5b5e58; margin: 0 0 8px;">
        Portfolio Inquiry
      </p>
      <h1 style="font-size: 22px; line-height: 1.3; margin: 0 0 20px; color: #14181b;">
        ${safeSubject}
      </h1>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; color: #5b5e58; width: 90px;">From</td>
          <td style="padding: 6px 0; font-weight: 600;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #5b5e58;">Reply-To</td>
          <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #c85a32;">${safeEmail}</a></td>
        </tr>
      </table>
      <div style="padding: 16px; background: #ffffff; border: 1px solid #e5dfcf; border-radius: 12px; font-size: 15px; line-height: 1.6; color: #14181b;">
        ${safeMessage}
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions so automated bots stop probing
  const honeypot = normalizeLine(payload.company);
  if (honeypot.length > 0) {
    return Response.json({ ok: true, id: "filtered" }, { status: 200 });
  }

  const name = normalizeLine(payload.name);
  const email = normalizeLine(payload.email);
  const subject = normalizeLine(payload.subject) || "General Inquiry";
  const message = normalizeMessage(payload.message);

  if (name.length < 2 || name.length > 120) {
    return Response.json(
      { ok: false, error: "Please enter your name (2 to 120 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length > 120) {
    return Response.json(
      { ok: false, error: "Topic is too long." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return Response.json(
      {
        ok: false,
        error: "Please include between 10 and 4000 characters in your message.",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      {
        ok: false,
        fallback: "mailto",
        error: "Direct delivery is not configured on this server yet.",
      },
      { status: 503 }
    );
  }

  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [PROFILE.email],
      replyTo: email,
      subject: `[Portfolio: ${subject}] Message from ${name}`,
      text: `Name: ${name}\nReply-to: ${email}\nTopic: ${subject}\n\n${message}`,
      html: buildEmailHtml({ name, email, subject, message }),
    });

    if (error) {
      console.error("Resend delivery failed:", error.message);
      return Response.json(
        {
          ok: false,
          fallback: "mailto",
          error:
            "Direct delivery is temporarily unavailable. Use the email draft option instead.",
        },
        { status: 502 }
      );
    }

    return Response.json({ ok: true, id: data?.id ?? null }, { status: 200 });
  } catch (err) {
    console.error("Resend request error:", err);
    return Response.json(
      {
        ok: false,
        fallback: "mailto",
        error:
          "Could not reach the email delivery service. Use the email draft option instead.",
      },
      { status: 502 }
    );
  }
}
