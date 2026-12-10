import { PROFILE } from "@/data/portfolio";

export interface OpportunityBriefPayload {
  senderName: string;
  senderEmail: string;
  opportunityType: string;
  scopeNotes: string;
  clarifications?: string[];
}

export type ResendDispatchResult =
  | { status: "sent"; id?: string }
  | { status: "missing_endpoint" }
  | { status: "error"; message: string };

const RESEND_ENDPOINT = process.env.NEXT_PUBLIC_RESEND_ENDPOINT?.trim() ?? "";

export async function sendOpportunityViaResend(
  payload: OpportunityBriefPayload
): Promise<ResendDispatchResult> {
  if (!RESEND_ENDPOINT) {
    return { status: "missing_endpoint" };
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: PROFILE.email,
        ...payload,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: string;
      error?: string;
      message?: string;
    };

    if (!response.ok) {
      return {
        status: "error",
        message: data.error || data.message || `HTTP ${response.status}`,
      };
    }

    return { status: "sent", id: data.id };
  } catch (err) {
    return {
      status: "error",
      message: err instanceof Error ? err.message : "Network error",
    };
  }
}

export function buildMailtoFallbackUrl(payload: OpportunityBriefPayload): string {
  const subject = `[Portfolio Opportunity] ${payload.opportunityType} — ${payload.senderName}`;
  const bodyLines = [
    `Hi Puneet,`,
    ``,
    `Opportunity Type: ${payload.opportunityType}`,
    `From: ${payload.senderName} (${payload.senderEmail})`,
    ``,
    `Clarified Requirements & Notes:`,
    payload.scopeNotes,
    ...(payload.clarifications && payload.clarifications.length > 0
      ? ["", "Additional Context:", ...payload.clarifications.map((c) => `- ${c}`)]
      : []),
    ``,
    `— Captured via J.A.R.V.I.S. Portfolio Assistant`,
  ];

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join("\n")
  )}`;
}
