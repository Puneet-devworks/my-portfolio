import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";
import type { OpportunityBriefPayload } from "@/lib/sendViaResend";

export type JarvisActionType =
  | "copy-email"
  | "download-resume"
  | "jump-work"
  | "jump-experience"
  | "jump-skills"
  | "jump-contact"
  | "start-intake"
  | "send-brief"
  | "edit-brief"
  | "cancel-intake";

export interface JarvisAction {
  label: string;
  type: JarvisActionType;
  value?: string;
}

export type IntakeStage =
  | "idle"
  | "awaiting_type"
  | "awaiting_scope"
  | "awaiting_clarification"
  | "awaiting_contact"
  | "confirm_send";

export interface IntakeDraft {
  stage: IntakeStage;
  opportunityType: string;
  scopeNotes: string;
  clarifications: string[];
  senderName: string;
  senderEmail: string;
}

export const INITIAL_INTAKE_DRAFT: IntakeDraft = {
  stage: "idle",
  opportunityType: "",
  scopeNotes: "",
  clarifications: [],
  senderName: "",
  senderEmail: "",
};

export interface JarvisReply {
  text: string;
  bullets?: string[];
  actions?: JarvisAction[];
  quickChoices?: string[];
  briefPreview?: OpportunityBriefPayload;
}

export const JARVIS_INITIAL_GREETING: JarvisReply = {
  text: "Good day. I'm J.A.R.V.I.S., Puneet Tiwari's portfolio assistant. Puneet brings 8+ years of full-stack engineering across travel-tech, enterprise microservices, and AI, RAG & Agentic Systems — and is open to connecting on work opportunities that align. Share what you're looking to build or hire for, and I'll take notes and send a structured brief directly to Puneet.",
  bullets: [
    "AI, RAG & Agentic Systems: Retrieval pipelines, vector search & multi-agent tool-calling workflows",
    "Full-Stack & Travel-Tech: Next.js, React, Node.js, Java/Spring Boot & AWS at TBO.COM, Classic Vacations & SAP Labs",
  ],
  actions: [
    { label: "Discuss a Work Opportunity", type: "start-intake" },
    { label: "Download Resume", type: "download-resume" },
  ],
};

export const JARVIS_QUICK_PROMPTS: string[] = [
  "I want to discuss a work opportunity",
  "What AI, RAG & Agentic work can Puneet build?",
  "Summarize 8+ years experience",
  "Featured systems & projects",
  "Full tech stack",
];

const OPPORTUNITY_TYPES = [
  "Full-Time / Senior Role",
  "AI, RAG & Agentic System",
  "Full-Stack / Travel-Tech Build",
  "Architecture / Advisory",
];

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

function parseNameAndEmail(input: string): { name: string; email: string } | null {
  const match = input.match(EMAIL_REGEX);
  if (!match) return null;
  const email = match[0].trim();
  const remaining = input
    .replace(email, "")
    .replace(/[,;|<>()-]+/g, " ")
    .replace(/\b(my name is|i am|i'm|name|email|contact|is|at)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fallbackName = email.split("@")[0].replace(/[._-]+/g, " ");
  const name =
    remaining.length >= 2
      ? remaining
      : fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);

  return { name, email };
}

export function isOpportunityIntent(q: string): boolean {
  const lower = q.trim().toLowerCase();
  // Questions like "Why should I hire Puneet?" should be answered first via Groq, not hijacked into intake
  if (/^(why|what|how|who|when|where|should i|can puneet|does puneet|is puneet|tell me)\b/.test(lower)) {
    return false;
  }
  return /\b(discuss a work|work opportunity|work opportunities|work together|looking to hire|want to hire|hire puneet for|send a brief|project inquiry|build for me|schedule an interview)\b/.test(
    lower
  );
}

export function isHiringOrRoleQuestion(q: string): boolean {
  return /\b(hire|hiring|opportunity|opportunities|role|job|available|availability|collaborat|consult|freelance|recruit|interview)\b/.test(
    q.toLowerCase()
  );
}

export function startOpportunityIntake(seedText?: string): {
  nextDraft: IntakeDraft;
  reply: JarvisReply;
} {
  const cleaned = seedText?.trim() ?? "";
  // Check if user already described a specific type/scope in their first message
  const hasRichDetails =
    cleaned.split(/\s+/).length >= 8 &&
    !/^(i want to discuss a work opportunity|work opportunities & availability)$/i.test(cleaned);

  if (hasRichDetails) {
    const inferredType = /\b(ai|rag|agent|llm|bot)\b/i.test(cleaned)
      ? "AI, RAG & Agentic System"
      : /\b(full[- ]?time|role|position|hiring|engineer|lead)\b/i.test(cleaned)
        ? "Full-Time / Senior Role"
        : "Full-Stack / Architecture Opportunity";

    return {
      nextDraft: {
        ...INITIAL_INTAKE_DRAFT,
        stage: "awaiting_clarification",
        opportunityType: inferredType,
        scopeNotes: cleaned,
      },
      reply: {
        text: `I've noted your initial requirement under **${inferredType}**. To help Puneet prepare a thoughtful response, could you clarify a couple of details (e.g., expected timeline, target tech/AI stack, or team setup)?`,
        actions: [{ label: "Cancel", type: "cancel-intake" }],
        quickChoices: [
          "Immediate / 2-4 weeks · Remote or Bangalore",
          "AI / RAG integration with existing product",
          "Skip to contact details",
        ],
      },
    };
  }

  return {
    nextDraft: {
      ...INITIAL_INTAKE_DRAFT,
      stage: "awaiting_type",
    },
    reply: {
      text: "I'd be happy to take notes on your requirement and forward a structured brief directly to Puneet. First, what type of opportunity or engagement are you exploring?",
      quickChoices: OPPORTUNITY_TYPES,
      actions: [{ label: "Cancel", type: "cancel-intake" }],
    },
  };
}

export function processJarvisTurn(
  input: string,
  draft: IntakeDraft
): { nextDraft: IntakeDraft; reply: JarvisReply } {
  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  // Global cancel / exit intake
  if (
    draft.stage !== "idle" &&
    /^(cancel|stop|exit|nevermind|never mind|back|reset)$/i.test(lower)
  ) {
    return {
      nextDraft: INITIAL_INTAKE_DRAFT,
      reply: {
        text: "No problem — I've cleared the intake notes. Feel free to ask anything else about Puneet's experience, AI/RAG capabilities, or projects.",
        actions: [{ label: "Discuss a Work Opportunity", type: "start-intake" }],
      },
    };
  }

  // Active Multi-Turn Opportunity Intake Flow
  if (draft.stage === "awaiting_type") {
    return {
      nextDraft: {
        ...draft,
        stage: "awaiting_scope",
        opportunityType: trimmed,
      },
      reply: {
        text: `Got it — **${trimmed}**. Could you describe the key requirements or what you'd like to accomplish? (For example: product goals, role expectations, AI/RAG or tech stack needs, or timeline.)`,
        actions: [{ label: "Cancel", type: "cancel-intake" }],
      },
    };
  }

  if (draft.stage === "awaiting_scope") {
    const wordCount = trimmed.split(/\s+/).length;
    const updatedNotes = draft.scopeNotes ? `${draft.scopeNotes}\n${trimmed}` : trimmed;

    // Ask one clarifying follow-up if the first scope note is brief or lacks timeline/stack
    const needsClarification =
      wordCount < 10 ||
      !/\b(timeline|week|month|quarter|asap|remote|bangalore|react|next|java|spring|node|ai|rag|agent|aws)\b/i.test(
        trimmed
      );

    if (needsClarification) {
      return {
        nextDraft: {
          ...draft,
          stage: "awaiting_clarification",
          scopeNotes: updatedNotes,
        },
        reply: {
          text: "Noted! One quick clarification so Puneet has full context: what is your target timeline, preferred tech/AI stack, or engagement model (full-time, consulting, or milestone-based)?",
          quickChoices: [
            "Full-time · Immediate / 30 days notice",
            "Consulting / Milestone-based · 1-3 months",
            "Skip to contact details",
          ],
          actions: [{ label: "Cancel", type: "cancel-intake" }],
        },
      };
    }

    return {
      nextDraft: {
        ...draft,
        stage: "awaiting_contact",
        scopeNotes: updatedNotes,
      },
      reply: {
        text: "Thanks — I've captured those requirements. Lastly, what is your **name and email address** so Puneet can reply directly?",
        actions: [{ label: "Cancel", type: "cancel-intake" }],
      },
    };
  }

  if (draft.stage === "awaiting_clarification") {
    const isSkip = /^skip/i.test(lower) || lower === "next";
    const nextClarifications = isSkip
      ? draft.clarifications
      : [...draft.clarifications, trimmed];

    return {
      nextDraft: {
        ...draft,
        stage: "awaiting_contact",
        clarifications: nextClarifications,
      },
      reply: {
        text: "Got those notes recorded. What is your **name and email address** so Puneet can follow up with you directly? (e.g. `Priya Nair, priya@company.com`)",
        actions: [{ label: "Cancel", type: "cancel-intake" }],
      },
    };
  }

  if (draft.stage === "awaiting_contact") {
    const parsed = parseNameAndEmail(trimmed);
    if (!parsed) {
      return {
        nextDraft: draft,
        reply: {
          text: "I didn't catch a valid email address in that message. Please share your **name and email** (for example: `Alex Rivera, alex@company.com`) so Puneet can reach back out.",
          actions: [{ label: "Cancel", type: "cancel-intake" }],
        },
      };
    }

    const nextDraft: IntakeDraft = {
      ...draft,
      stage: "confirm_send",
      senderName: parsed.name,
      senderEmail: parsed.email,
    };

    const brief: OpportunityBriefPayload = {
      senderName: nextDraft.senderName,
      senderEmail: nextDraft.senderEmail,
      opportunityType: nextDraft.opportunityType,
      scopeNotes: nextDraft.scopeNotes,
      clarifications: nextDraft.clarifications,
    };

    return {
      nextDraft,
      reply: {
        text: "Everything is organized. Please review the clarified brief below and click **Send to Puneet** to email it directly to `puneet.devdomain@gmail.com`:",
        briefPreview: brief,
        actions: [
          { label: "Send to Puneet", type: "send-brief" },
          { label: "Add More Notes", type: "edit-brief" },
          { label: "Cancel", type: "cancel-intake" },
        ],
      },
    };
  }

  if (draft.stage === "confirm_send") {
    if (/^(send|yes|confirm|submit|ok|go ahead)\b/i.test(lower)) {
      const brief: OpportunityBriefPayload = {
        senderName: draft.senderName,
        senderEmail: draft.senderEmail,
        opportunityType: draft.opportunityType,
        scopeNotes: draft.scopeNotes,
        clarifications: draft.clarifications,
      };
      return {
        nextDraft: draft,
        reply: {
          text: "Dispatching your clarified brief now...",
          briefPreview: brief,
          actions: [{ label: "Send to Puneet", type: "send-brief" }],
        },
      };
    }

    // Treat extra text while in confirm_send as additional scope notes!
    const updatedDraft: IntakeDraft = {
      ...draft,
      clarifications: [...draft.clarifications, trimmed],
    };
    const brief: OpportunityBriefPayload = {
      senderName: updatedDraft.senderName,
      senderEmail: updatedDraft.senderEmail,
      opportunityType: updatedDraft.opportunityType,
      scopeNotes: updatedDraft.scopeNotes,
      clarifications: updatedDraft.clarifications,
    };
    return {
      nextDraft: updatedDraft,
      reply: {
        text: "Added that note to your brief. Ready to send to Puneet whenever you are:",
        briefPreview: brief,
        actions: [
          { label: "Send to Puneet", type: "send-brief" },
          { label: "Cancel", type: "cancel-intake" },
        ],
      },
    };
  }

  // Idle mode: check if user wants to discuss a work opportunity
  if (isOpportunityIntent(lower)) {
    return startOpportunityIntake(trimmed);
  }

  // Standard Knowledge Q&A Responses
  if (
    /\b(ai|rag|agent|agentic|llm|langchain|langgraph|mcp|vector|pgvector|chromadb|embedding|genai|generative|chatbot|automation|gemini|openai)\b/.test(
      lower
    )
  ) {
    return {
      nextDraft: draft,
      reply: {
        text: "Puneet is a Generative AI Engineer specializing in Python, LangChain, LangGraph, RAG, MCP architecture, and human-in-the-loop agentic systems:",
        bullets: [
          "Production Agentic AI (TBO.COM): Real-time booking reconciliation & agency support automation using LangGraph, MCP tool calling, typed tools, and human approval gates",
          "RAG & Vector Search: Internal engineering knowledge assistant (Python/LangChain) and OpsPilot AI runbook triage with PostgreSQL/pgvector & ChromaDB",
          "Multimodal & Structured Outputs: AdAstra campaign optimization (Gemini, Pydantic, SQLite/PostgreSQL) — 73/73 offline tests & 37/37 gold validation cases",
        ],
        actions: [
          { label: "Scope an AI Project with Me", type: "start-intake" },
          { label: "View Skills", type: "jump-skills" },
          { label: "View Work", type: "jump-work" },
        ],
      },
    };
  }

  if (
    /\b(experience|career|work history|company|companies|tbo|classic|sap|concur|years|background)\b/.test(
      lower
    )
  ) {
    return {
      nextDraft: draft,
      reply: {
        text: "Puneet has 8+ years of production engineering experience across travel-tech and enterprise software:",
        bullets: EXPERIENCES.map(
          (exp) => `${exp.company} (${exp.period}) — ${exp.role}: ${exp.bullets[0]}`
        ),
        actions: [
          { label: "Discuss a Role / Opportunity", type: "start-intake" },
          { label: "Jump to Experience", type: "jump-experience" },
          { label: "Download Resume", type: "download-resume" },
        ],
      },
    };
  }

  if (
    /\b(project|projects|built|adastra|opspilot|hotel|temporal|auth|oidc|pkce|resume lens|telecore|bizwapp|tradeastra|bitbot|booking|my groups|group booking|receipts|portfolio)\b/.test(
      lower
    )
  ) {
    return {
      nextDraft: draft,
      reply: {
        text: "Here are the flagship AI, distributed systems, and full-stack platforms Puneet has architected:",
        bullets: PROJECTS.slice(0, 6).map(
          (p) => `${p.title} (${p.metricValue} ${p.metricLabel}): ${p.description}`
        ),
        actions: [
          { label: "Explore Work Section", type: "jump-work" },
          { label: "Discuss a Similar Build", type: "start-intake" },
        ],
      },
    };
  }

  if (
    /\b(skill|skills|stack|tech|technology|technologies|python|fastapi|react|next|angular|node|java|spring|aws|docker|kafka|temporal|mongo|sql|postgres|redis|typescript|oauth)\b/.test(
      lower
    )
  ) {
    return {
      nextDraft: draft,
      reply: {
        text: "Puneet works across the full modern engineering stack, combining production backend/cloud depth with AI & frontend architecture:",
        bullets: SKILL_CATEGORIES.map(
          (cat) => `${cat.title}: ${cat.skills.join(", ")}`
        ),
        actions: [
          { label: "View Skills Grid", type: "jump-skills" },
          { label: "Discuss a Work Opportunity", type: "start-intake" },
        ],
      },
    };
  }

  if (
    /\b(education|college|degree|mnnit|upsee|rank|university|academic|achievement|hackerrank|orchestrate|geeksforgeeks|codex|cpi)\b/.test(
      lower
    )
  ) {
    return {
      nextDraft: draft,
      reply: {
        text: `Puneet holds a ${EDUCATION.degree} from ${EDUCATION.institution} (${EDUCATION.period}, ${EDUCATION.cpi}).`,
        bullets: [
          `${EDUCATION.highlight}`,
          ...EDUCATION.awards.map((a) => `${a.title}: ${a.detail}`),
        ],
        actions: [
          { label: "Discuss a Work Opportunity", type: "start-intake" },
          { label: "Download Resume", type: "download-resume" },
        ],
      },
    };
  }

  if (/\b(contact|email|mail|phone|call|linkedin|github|resume|cv|location|bangalore)\b/.test(lower)) {
    return {
      nextDraft: draft,
      reply: {
        text: `Puneet is based in ${PROFILE.location}. I can take your requirements right here and send a structured brief directly to Puneet, or you can use the quick actions below:`,
        bullets: [
          `Email: ${PROFILE.email}`,
          `Phone: ${PROFILE.phone}`,
          `LinkedIn: ${PROFILE.linkedin}`,
        ],
        actions: [
          { label: "Send a Brief via J.A.R.V.I.S.", type: "start-intake" },
          { label: "Copy Email", type: "copy-email" },
          { label: "Download Resume", type: "download-resume" },
        ],
      },
    };
  }

  if (/^(hi|hello|hey|jarvis|who|about)\b/.test(lower)) {
    return {
      nextDraft: draft,
      reply: {
        text: "Hello! Puneet Tiwari is a Full Stack Developer (8+ yrs) specializing in scalable travel-tech platforms, enterprise microservices, and AI, RAG & Agentic Systems. Would you like me to take notes on a work opportunity to send to Puneet, or answer questions about his background?",
        actions: [
          { label: "Discuss a Work Opportunity", type: "start-intake" },
          { label: "Explore Work", type: "jump-work" },
        ],
      },
    };
  }

  return {
    nextDraft: draft,
    reply: {
      text: "I can answer questions about Puneet's 8+ years of experience, his AI / RAG / Agentic Systems work, or take notes on a role or project and forward a structured brief directly to Puneet.",
      actions: [
        { label: "Discuss a Work Opportunity", type: "start-intake" },
        { label: "Explore Work", type: "jump-work" },
        { label: "Download Resume", type: "download-resume" },
      ],
    },
  };
}
