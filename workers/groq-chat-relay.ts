/**
 * Serverless Groq LLM Streaming + GitHub Context Relay (Cloudflare Workers compatible).
 * Keeps GROQ_API_KEY private off the static GitHub Pages client bundle.
 *
 * Setup:
 *   1. npx wrangler deploy workers/groq-chat-relay.ts --name portfolio-groq-relay
 *   2. npx wrangler secret put GROQ_API_KEY
 *   3. Add the deployed worker URL as GitHub Repo Secret: GROQ_ENDPOINT
 *      (and NEXT_PUBLIC_GROQ_ENDPOINT in .env.local for local dev)
 */

interface Env {
  GROQ_API_KEY: string;
  GROQ_MODEL?: string;
  GITHUB_USERNAME?: string;
}

interface ChatHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRelayRequest {
  messages?: ChatHistoryMessage[];
  portfolioContext?: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  fork: boolean;
}

const ALLOWED_ORIGINS = new Set([
  "https://puneet-devworks.github.io",
  "http://localhost:3000",
]);

let cachedGitHubSummary = "";
let cachedAt = 0;
const CACHE_TTL_MS = 15 * 60 * 1000;

function corsHeaders(origin: string | null, contentType = "application/json"): HeadersInit {
  const allowOrigin =
    origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://puneet-devworks.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": contentType,
  };
}

async function getGitHubContext(username: string): Promise<string> {
  const now = Date.now();
  if (cachedGitHubSummary && now - cachedAt < CACHE_TTL_MS) {
    return cachedGitHubSummary;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=15`,
      {
        headers: {
          "User-Agent": "jarvis-portfolio-assistant",
          Accept: "application/vnd.github+json",
        },
      }
    );
    if (!res.ok) return cachedGitHubSummary || "GitHub profile: https://github.com/Puneet-devworks";
    const repos = (await res.json()) as GitHubRepo[];
    const lines = repos
      .filter((r) => !r.fork)
      .slice(0, 12)
      .map(
        (r) =>
          `- ${r.name}${r.language ? ` [${r.language}]` : ""}${
            r.stargazers_count > 0 ? ` (★${r.stargazers_count})` : ""
          }: ${r.description || "Repository"} (${r.html_url})`
      );

    cachedGitHubSummary =
      lines.length > 0
        ? `Live GitHub Repositories (github.com/${username}):\n${lines.join("\n")}`
        : `GitHub profile: https://github.com/${username}`;
    cachedAt = now;
    return cachedGitHubSummary;
  } catch {
    return cachedGitHubSummary || `GitHub profile: https://github.com/${username}`;
  }
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: corsHeaders(origin),
      });
    }

    if (!env.GROQ_API_KEY) {
      return new Response(JSON.stringify({ error: "GROQ_API_KEY not configured" }), {
        status: 500,
        headers: corsHeaders(origin),
      });
    }

    const body = (await request.json().catch(() => null)) as ChatRelayRequest | null;
    if (!body?.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages array is required" }), {
        status: 400,
        headers: corsHeaders(origin),
      });
    }

    const username = env.GITHUB_USERNAME || "Puneet-devworks";
    const githubContext = await getGitHubContext(username);

    const systemPrompt = [
      "You are J.A.R.V.I.S., Puneet Tiwari's professional AI portfolio assistant.",
      "Answer questions about Puneet's technical capabilities, experience, projects, resume, and GitHub repositories accurately, concisely, and in a polished engineering tone.",
      "Rules:",
      "- Only state facts, technologies, metrics, companies, and repositories present in the context below. Never invent metrics or employers.",
      "- Use clean markdown bullet points when listing capabilities or projects.",
      "- If someone expresses interest in hiring, consulting, or discussing a work opportunity, encourage them to share their scope or click 'Discuss a Work Opportunity' so J.A.R.V.I.S. can collect their brief and email Puneet.",
      "",
      body.portfolioContext || "",
      "",
      githubContext,
    ].join("\n");

    const sanitizedMessages = body.messages
      .slice(-10)
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
        stream: true,
        temperature: 0.3,
        max_tokens: 650,
        messages: [{ role: "system", content: systemPrompt }, ...sanitizedMessages],
      }),
    });

    if (!groqRes.ok || !groqRes.body) {
      const errText = await groqRes.text().catch(() => "Groq API error");
      return new Response(JSON.stringify({ error: errText }), {
        status: groqRes.status || 502,
        headers: corsHeaders(origin),
      });
    }

    return new Response(groqRes.body, {
      status: 200,
      headers: {
        ...corsHeaders(origin, "text/event-stream; charset=utf-8"),
        "Cache-Control": "no-cache, no-transform",
      },
    });
  },
};

export default worker;
