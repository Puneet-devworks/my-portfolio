import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

const GROQ_ENDPOINT = process.env.NEXT_PUBLIC_GROQ_ENDPOINT?.trim() ?? "";

export function isGroqConfigured(): boolean {
  return GROQ_ENDPOINT.length > 0;
}

export interface GroqHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

let cachedContext: string | null = null;

export function buildPortfolioKnowledgeContext(): string {
  if (cachedContext) return cachedContext;

  const skillsBlock = SKILL_CATEGORIES.map(
    (c) => `- ${c.title}: ${c.skills.join(", ")}`
  ).join("\n");

  const expBlock = EXPERIENCES.map((e) => {
    const sub = e.subRoles
      ? e.subRoles
          .map(
            (s) =>
              `  * ${s.organization} (${s.unit}, ${s.period}): ${s.bullets.join(" ")}`
          )
          .join("\n")
      : e.bullets.map((b) => `  * ${b}`).join("\n");
    return `- ${e.company} | ${e.role} | ${e.period} | ${e.location}\n${sub}`;
  }).join("\n");

  const projectsBlock = PROJECTS.map(
    (p) =>
      `- ${p.title} (${p.subtitle}) [${p.tech.join(", ")}]: ${p.description} Highlights: ${p.highlights.join(
        "; "
      )}`
  ).join("\n");

  const awardsBlock = EDUCATION.awards
    .map((a) => `- ${a.title}: ${a.detail}`)
    .join("\n");

  cachedContext = [
    `CANDIDATE PROFILE:`,
    `Name: ${PROFILE.name} | Title: ${PROFILE.title} | Location: ${PROFILE.location}`,
    `GitHub: ${PROFILE.github} | LinkedIn: ${PROFILE.linkedin} | Email: ${PROFILE.email}`,
    `Summary: ${PROFILE.summary}`,
    ``,
    `TECHNICAL SKILLS:`,
    skillsBlock,
    ``,
    `PROFESSIONAL EXPERIENCE:`,
    expBlock,
    ``,
    `KEY PROJECTS:`,
    projectsBlock,
    ``,
    `EDUCATION & ACHIEVEMENTS:`,
    `${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period}, ${EDUCATION.cpi})`,
    `${EDUCATION.highlight}`,
    awardsBlock,
  ].join("\n");

  return cachedContext;
}

export type GroqStreamResult =
  | { ok: true; fullText: string }
  | { ok: false; reason: "unconfigured" | "error"; message?: string };

export async function streamJarvisGroqReply(params: {
  history: GroqHistoryMessage[];
  onToken: (partialText: string) => void;
  signal?: AbortSignal;
}): Promise<GroqStreamResult> {
  if (!GROQ_ENDPOINT) {
    return { ok: false, reason: "unconfigured" };
  }

  try {
    const res = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: params.signal,
      body: JSON.stringify({
        messages: params.history.slice(-10),
        portfolioContext: buildPortfolioKnowledgeContext(),
      }),
    });

    if (!res.ok || !res.body) {
      return {
        ok: false,
        reason: "error",
        message: `HTTP ${res.status}`,
      };
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";
    let fullText = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;

        try {
          const parsed = JSON.parse(payload) as {
            choices?: Array<{ delta?: { content?: string } }>;
          };
          const token = parsed.choices?.[0]?.delta?.content;
          if (token) {
            fullText += token;
            params.onToken(fullText);
          }
        } catch {
          // Ignore partial or non-JSON keepalive frames
        }
      }
    }

    if (!fullText.trim()) {
      return { ok: false, reason: "error", message: "Empty Groq stream" };
    }

    return { ok: true, fullText };
  } catch (err) {
    return {
      ok: false,
      reason: "error",
      message: err instanceof Error ? err.message : "Stream error",
    };
  }
}

export async function streamSimulatedText(
  fullText: string,
  onToken: (partialText: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const words = fullText.split(/(\s+)/);
  let acc = "";
  for (let i = 0; i < words.length; i += 2) {
    if (signal?.aborted) return;
    acc += words[i] + (words[i + 1] ?? "");
    onToken(acc);
    await new Promise((r) => setTimeout(r, 18));
  }
}
