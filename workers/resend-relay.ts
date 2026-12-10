/**
 * Serverless Resend Relay Worker (Cloudflare Workers compatible).
 * Keeps RESEND_API_KEY private off the static GitHub Pages client bundle.
 *
 * Setup:
 *   1. npx wrangler deploy workers/resend-relay.ts --name portfolio-resend-relay
 *   2. npx wrangler secret put RESEND_API_KEY
 *   3. Add the deployed worker URL as GitHub Repo Secret: RESEND_ENDPOINT
 *      (and NEXT_PUBLIC_RESEND_ENDPOINT in .env.local for local dev)
 */

interface Env {
  RESEND_API_KEY: string;
  RESEND_FROM_EMAIL?: string;
  TARGET_EMAIL?: string;
}

interface RelayPayload {
  senderName?: string;
  senderEmail?: string;
  opportunityType?: string;
  scopeNotes?: string;
  clarifications?: string[];
}

const ALLOWED_ORIGINS = new Set([
  "https://puneet-devworks.github.io",
  "http://localhost:3000",
]);

function corsHeaders(origin: string | null): HeadersInit {
  const allowOrigin =
    origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://puneet-devworks.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers,
      });
    }

    if (!env.RESEND_API_KEY) {
      return new Response(JSON.stringify({ error: "RESEND_API_KEY not configured" }), {
        status: 500,
        headers,
      });
    }

    const body = (await request.json().catch(() => null)) as RelayPayload | null;
    if (!body?.senderEmail || !body?.scopeNotes) {
      return new Response(
        JSON.stringify({ error: "senderEmail and scopeNotes are required" }),
        { status: 400, headers }
      );
    }

    const senderName = body.senderName?.trim() || "Portfolio Visitor";
    const senderEmail = body.senderEmail.trim();
    const opportunityType = body.opportunityType?.trim() || "Work Opportunity";
    const scopeNotes = body.scopeNotes.trim();
    const clarifications = Array.isArray(body.clarifications) ? body.clarifications : [];

    const toEmail = env.TARGET_EMAIL || "puneet.devdomain@gmail.com";
    const fromEmail = env.RESEND_FROM_EMAIL || "J.A.R.V.I.S. <onboarding@resend.dev>";

    const html = `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; padding: 20px; background: #0b0f17; color: #f1f5f9; border-radius: 12px;">
        <h2 style="color: #38bdf8; margin-top: 0;">New Opportunity Brief via J.A.R.V.I.S.</h2>
        <p><strong>Opportunity Type:</strong> ${escapeHtml(opportunityType)}</p>
        <p><strong>From:</strong> ${escapeHtml(senderName)} (&lt;${escapeHtml(senderEmail)}&gt;)</p>
        <div style="margin-top: 16px; padding: 14px; background: #111827; border-left: 3px solid #f59e0b; border-radius: 6px;">
          <p style="margin: 0 0 6px; color: #fcd34d; font-weight: 600;">Requirements &amp; Notes</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(scopeNotes)}</p>
        </div>
        ${
          clarifications.length > 0
            ? `<div style="margin-top: 14px;"><strong>Clarifications:</strong><ul>${clarifications
                .map((c) => `<li>${escapeHtml(c)}</li>`)
                .join("")}</ul></div>`
            : ""
        }
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: senderEmail,
        subject: `[J.A.R.V.I.S. Brief] ${opportunityType} — ${senderName}`,
        html,
      }),
    });

    const resendData = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      return new Response(
        JSON.stringify({ error: "Resend API rejected request", details: resendData }),
        { status: resendRes.status, headers }
      );
    }

    return new Response(JSON.stringify(resendData), { status: 200, headers });
  },
};

export default worker;
