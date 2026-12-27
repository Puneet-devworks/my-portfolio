"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  Square,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  isGroqConfigured,
  streamJarvisGroqReply,
  streamSimulatedText,
  type GroqHistoryMessage,
} from "@/lib/groqChatClient";
import {
  INITIAL_INTAKE_DRAFT,
  isHiringOrRoleQuestion,
  isOpportunityIntent,
  JARVIS_INITIAL_GREETING,
  JARVIS_QUICK_PROMPTS,
  processJarvisTurn,
  startOpportunityIntake,
  type IntakeDraft,
  type JarvisAction,
  type JarvisActionType,
} from "@/lib/jarvisBrain";
import {
  buildMailtoFallbackUrl,
  sendOpportunityViaResend,
  type OpportunityBriefPayload,
} from "@/lib/sendViaResend";

interface ChatMessage {
  id: string;
  role: "jarvis" | "user";
  text: string;
  streaming?: boolean;
  bullets?: string[];
  actions?: JarvisAction[];
  quickChoices?: string[];
  briefPreview?: OpportunityBriefPayload;
  mailtoFallback?: string;
}

function renderInlineFormatting(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-800/90 px-1 py-0.5 font-mono text-[10px] text-sky-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedChatText({ text, streaming }: { text: string; streaming?: boolean }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        const isLast = idx === lines.length - 1;
        if (!line) return <div key={idx} className="h-1" />;

        const bulletMatch = line.match(/^([-*•]|\d+\.)\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-200">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
              <span>
                {renderInlineFormatting(bulletMatch[2])}
                {streaming && isLast && (
                  <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-sky-400 align-middle" />
                )}
              </span>
            </div>
          );
        }

        return (
          <p key={idx}>
            {renderInlineFormatting(line)}
            {streaming && isLast && (
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-sky-400 align-middle" />
            )}
          </p>
        );
      })}
      {!text && streaming && (
        <span className="inline-block h-3 w-1.5 animate-pulse bg-sky-400 align-middle" />
      )}
    </div>
  );
}

interface JarvisChatProps {
  hudMode: boolean;
  open: boolean;
  onToggleOpen: () => void;
  onCopyEmail: () => void;
  onJumpToSection: (sectionId: string) => void;
}

function JarvisEmblem({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      {/* Rotating Holographic Reactor Ring */}
      <circle
        cx="22"
        cy="22"
        r="19"
        stroke="#38bdf8"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeDasharray="6 4"
        className="animate-reactor-cw"
      />
      <circle
        cx="22"
        cy="22"
        r="15.5"
        stroke="#f59e0b"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 5"
        className="animate-reactor-ccw"
      />
      {/* J.A.R.V.I.S. Helmet Silhouette */}
      <path
        d="M22 7.5C15.8 7.5 11.5 11.8 11.5 18.2V25.5L15 33.5H29L32.5 25.5V18.2C32.5 11.8 28.2 7.5 22 7.5Z"
        fill="#b91c1c"
        stroke="#f59e0b"
        strokeWidth="1.4"
      />
      {/* Gold Faceplate */}
      <path
        d="M15 15.5L18 12.5H26L29 15.5V24.5L26 30.5H18L15 24.5V15.5Z"
        fill="#f59e0b"
      />
      {/* Forehead Reactor Notch */}
      <path d="M19.5 12.5L22 16L24.5 12.5" fill="#991b1b" />
      {/* Glowing Cyan Visor Eyes */}
      <path
        d="M16.2 19.8L20.5 20.6V22.2L16.4 21.8L16.2 19.8Z"
        fill="#e0f2fe"
        className="animate-pulse"
      />
      <path
        d="M27.8 19.8L23.5 20.6V22.2L27.6 21.8L27.8 19.8Z"
        fill="#e0f2fe"
        className="animate-pulse"
      />
      {/* Chin Jawline */}
      <path d="M18.5 27.5H25.5" stroke="#991b1b" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function JarvisFlyingSvg({ className = "h-8 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 34" className={className} fill="none" aria-hidden="true">
      {/* Thruster Plasma Trail */}
      <path d="M2 15L14 13.5V16.5L2 15Z" fill="#38bdf8" opacity="0.9" />
      <path d="M5 20L15 18.5V21L5 20Z" fill="#f59e0b" opacity="0.85" />
      {/* Trailing Armored Legs */}
      <rect x="14" y="12.5" width="12" height="4" rx="1.8" fill="#991b1b" stroke="#f59e0b" strokeWidth="1" />
      <rect x="14" y="17.5" width="12" height="4" rx="1.8" fill="#dc2626" stroke="#f59e0b" strokeWidth="1" />
      {/* Armored Torso */}
      <path d="M25 11.5H39L41 21.5H25V11.5Z" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.2" />
      {/* Chest Arc Reactor */}
      <circle cx="34" cy="16.5" r="2.6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
      {/* Outstretched Repulsor Arm */}
      <rect x="38" y="16" width="13" height="3.8" rx="1.8" fill="#dc2626" stroke="#f59e0b" strokeWidth="1" />
      <circle cx="52.5" cy="17.9" r="2.4" fill="#38bdf8" />
      {/* Helmet + Gold Faceplate + Cyan Visor */}
      <circle cx="42.5" cy="9.5" r="4.8" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.2" />
      <rect x="42.5" y="6.8" width="4.2" height="5.4" rx="1.4" fill="#f59e0b" />
      <rect x="44.2" y="8.4" width="2.6" height="1.6" fill="#e0f2fe" />
    </svg>
  );
}

type BubblePhase = "logo" | "fly-to-label" | "label" | "fly-to-logo";

export function JarvisChat({
  hudMode,
  open,
  onToggleOpen,
  onCopyEmail,
  onJumpToSection,
}: JarvisChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "jarvis",
      ...JARVIS_INITIAL_GREETING,
    },
  ]);
  const [draft, setDraft] = useState<IntakeDraft>(INITIAL_INTAKE_DRAFT);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [bubblePhase, setBubblePhase] = useState<BubblePhase>("logo");
  const endRef = useRef<HTMLDivElement | null>(null);
  const streamAbortRef = useRef<AbortController | null>(null);
  const groqLive = isGroqConfigured();

  // Cycle: round J.A.R.V.I.S. logo -> flying J.A.R.V.I.S. -> "Ask J.A.R.V.I.S." -> flying back -> logo
  useEffect(() => {
    if (open) return;

    let timer: ReturnType<typeof setTimeout>;
    if (bubblePhase === "logo") {
      timer = setTimeout(() => setBubblePhase("fly-to-label"), 8000);
    } else if (bubblePhase === "fly-to-label") {
      timer = setTimeout(() => setBubblePhase("label"), 900);
    } else if (bubblePhase === "label") {
      timer = setTimeout(() => setBubblePhase("fly-to-logo"), 4000);
    } else {
      timer = setTimeout(() => setBubblePhase("logo"), 900);
    }

    return () => clearTimeout(timer);
  }, [open, bubblePhase]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, sending]);

  const dispatchBrief = async (brief: OpportunityBriefPayload) => {
    if (sending) return;
    setSending(true);
    const result = await sendOpportunityViaResend(brief);
    setSending(false);

    if (result.status === "sent") {
      setDraft(INITIAL_INTAKE_DRAFT);
      setMessages((prev) => [
        ...prev,
        {
          id: `j-sent-${Date.now()}`,
          role: "jarvis",
          text: `Your brief has been sent directly to Puneet Tiwari (${PROFILE.email}). Thank you, ${brief.senderName} — Puneet will review your notes and reply to ${brief.senderEmail} soon.`,
          actions: [{ label: "Download Resume", type: "download-resume" }],
        },
      ]);
      return;
    }

    if (result.status === "missing_endpoint") {
      const mailtoUrl = buildMailtoFallbackUrl(brief);
      setMessages((prev) => [
        ...prev,
        {
          id: `j-fallback-${Date.now()}`,
          role: "jarvis",
          text: "Your brief is ready, but the Resend relay endpoint (NEXT_PUBLIC_RESEND_ENDPOINT) is not configured in this environment yet. You can send the exact brief using your email app below, or configure the Resend relay worker in workers/resend-relay.ts.",
          mailtoFallback: mailtoUrl,
          actions: [{ label: "Copy Email", type: "copy-email" }],
        },
      ]);
      return;
    }

    const mailtoUrl = buildMailtoFallbackUrl(brief);
    setMessages((prev) => [
      ...prev,
      {
        id: `j-err-${Date.now()}`,
        role: "jarvis",
        text: `Resend dispatch returned an error (${result.message}). You can retry or send the prepared brief directly via your email app:`,
        mailtoFallback: mailtoUrl,
        actions: [{ label: "Send to Puneet", type: "send-brief" }],
      },
    ]);
  };

  const stopStreaming = () => {
    streamAbortRef.current?.abort();
    streamAbortRef.current = null;
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) => (m.streaming ? { ...m, streaming: false } : m))
    );
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const inOpportunityFlow =
      draft.stage !== "idle" || isOpportunityIntent(trimmed.toLowerCase());

    if (inOpportunityFlow) {
      const { nextDraft, reply } = processJarvisTurn(trimmed, draft);
      setDraft(nextDraft);

      const botMsg: ChatMessage = {
        id: `j-${Date.now() + 1}`,
        role: "jarvis",
        ...reply,
      };

      setMessages((prev) => [...prev, userMsg, botMsg]);
      setInput("");

      // If user typed "send" / "yes" at confirm_send stage, auto-dispatch via SMTP/Resend
      if (
        draft.stage === "confirm_send" &&
        /^(send|yes|confirm|submit|ok|go ahead)\b/i.test(trimmed) &&
        reply.briefPreview
      ) {
        void dispatchBrief(reply.briefPreview);
      }
      return;
    }

    // Technical / Resume / GitHub Q&A -> stream response via Groq LLM (with local streaming fallback)
    const botId = `j-${Date.now() + 1}`;
    const placeholderBot: ChatMessage = {
      id: botId,
      role: "jarvis",
      text: "",
      streaming: true,
    };

    const history: GroqHistoryMessage[] = [
      ...messages
        .filter((m) => m.id !== "init" && m.text.trim().length > 0)
        .slice(-8)
        .map((m) => ({
          role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
          content: m.text,
        })),
      { role: "user", content: trimmed },
    ];

    setMessages((prev) => [...prev, userMsg, placeholderBot]);
    setInput("");
    setIsStreaming(true);

    const controller = new AbortController();
    streamAbortRef.current = controller;

    const updateBotText = (partial: string) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, text: partial } : m))
      );
    };

    const groqResult = await streamJarvisGroqReply({
      history,
      onToken: updateBotText,
      signal: controller.signal,
    });

    if (!groqResult.ok && !controller.signal.aborted) {
      const { reply } = processJarvisTurn(trimmed, draft);
      const fallbackCombined = [
        reply.text,
        ...(reply.bullets ? reply.bullets.map((b) => `- ${b}`) : []),
      ].join("\n");

      await streamSimulatedText(fallbackCombined, updateBotText, controller.signal);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: fallbackCombined,
                streaming: false,
                actions: reply.actions,
              }
            : m
        )
      );
    } else {
      const shouldAppendIntakeOffer = isHiringOrRoleQuestion(trimmed);
      setMessages((prev) =>
        prev.map((m) => {
          if (m.id !== botId) return m;
          const appendedText =
            shouldAppendIntakeOffer && !m.text.toLowerCase().includes("discuss a work opportunity")
              ? `${m.text}\n\nIf you'd like to explore an aligned role or project, click **Discuss a Work Opportunity** below and I'll take notes and send a structured brief directly to Puneet.`
              : m.text;
          return {
            ...m,
            text: appendedText,
            streaming: false,
            actions: shouldAppendIntakeOffer
              ? [
                  { label: "Discuss a Work Opportunity", type: "start-intake" },
                  { label: "Download Resume", type: "download-resume" },
                ]
              : m.actions,
          };
        })
      );
    }

    streamAbortRef.current = null;
    setIsStreaming(false);
  };

  const handleAction = (type: JarvisActionType) => {
    switch (type) {
      case "copy-email":
        onCopyEmail();
        break;
      case "download-resume": {
        const a = document.createElement("a");
        a.href = PROFILE.resumePath;
        a.download = "Puneet_Tiwari_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        break;
      }
      case "start-intake": {
        const { nextDraft, reply } = startOpportunityIntake();
        setDraft(nextDraft);
        setMessages((prev) => [
          ...prev,
          {
            id: `j-intake-${Date.now()}`,
            role: "jarvis",
            ...reply,
          },
        ]);
        break;
      }
      case "send-brief": {
        if (!draft.senderEmail || !draft.scopeNotes) return;
        void dispatchBrief({
          senderName: draft.senderName,
          senderEmail: draft.senderEmail,
          opportunityType: draft.opportunityType || "Work Opportunity",
          scopeNotes: draft.scopeNotes,
          clarifications: draft.clarifications,
        });
        break;
      }
      case "edit-brief": {
        setDraft((prev) => ({ ...prev, stage: "awaiting_clarification" }));
        setMessages((prev) => [
          ...prev,
          {
            id: `j-edit-${Date.now()}`,
            role: "jarvis",
            text: "Sure — type any additional requirements, timeline notes, or links you'd like me to attach to the brief.",
          },
        ]);
        break;
      }
      case "cancel-intake": {
        setDraft(INITIAL_INTAKE_DRAFT);
        setMessages((prev) => [
          ...prev,
          {
            id: `j-cancel-${Date.now()}`,
            role: "jarvis",
            text: "Intake cancelled. Feel free to ask about Puneet's work, AI/RAG systems, or start an inquiry anytime.",
          },
        ]);
        break;
      }
      case "jump-work":
        onJumpToSection("work");
        break;
      case "jump-experience":
        onJumpToSection("experience");
        break;
      case "jump-skills":
        onJumpToSection("skills");
        break;
      case "jump-contact":
        onJumpToSection("contact");
        break;
    }
  };

  const inputPlaceholder =
    draft.stage === "awaiting_type"
      ? "Type opportunity type or pick an option above..."
      : draft.stage === "awaiting_scope"
        ? "Describe your project, role, stack or goals..."
        : draft.stage === "awaiting_clarification"
          ? "Add timeline, stack, or engagement details..."
          : draft.stage === "awaiting_contact"
            ? "Enter your Name & Email (e.g. Alex, alex@company.com)"
            : "Ask about AI/RAG, experience, or discuss a role...";

  return (
    <>
      {/* Floating Chat Trigger Pill — morphs via flying J.A.R.V.I.S. between round logo and "Ask J.A.R.V.I.S." */}
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={open}
        aria-label="Toggle J.A.R.V.I.S. Portfolio Assistant"
        className={`fixed right-4 z-40 inline-flex h-12 items-center justify-center rounded-full border shadow-2xl backdrop-blur-xl transition-all duration-150 hover:scale-[1.04] ${
          open
            ? "gap-2 px-4"
            : bubblePhase === "label"
              ? "gap-2 px-4"
              : bubblePhase === "logo"
                ? "w-12 px-0"
                : "w-24 px-1.5"
        } ${hudMode ? "bottom-14" : "bottom-5"} ${
          hudMode
            ? "border-sky-400 bg-[#071424]/95 text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.35)]"
            : "border-slate-700 bg-slate-900/95 text-white hover:border-blue-500"
        }`}
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-sky-300" />
            <span className="font-mono text-xs font-semibold tracking-wide">Close</span>
          </>
        ) : bubblePhase === "label" ? (
          <>
            <span className="font-mono text-xs font-semibold tracking-wide">
              Ask J.A.R.V.I.S.
            </span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          </>
        ) : bubblePhase === "fly-to-label" ? (
          <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full">
            <JarvisFlyingSvg className="animate-jarvis-fly-out h-10 w-20" />
          </span>
        ) : bubblePhase === "fly-to-logo" ? (
          <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full">
            <JarvisFlyingSvg className="animate-jarvis-fly-in h-10 w-20" />
          </span>
        ) : (
          <>
            <JarvisEmblem className="h-9 w-9" />
            <span className="absolute -top-0.5 -right-0.5 z-20 h-3 w-3 animate-pulse rounded-full border-2 border-[#0b0f17] bg-emerald-400" />
          </>
        )}
      </button>

      {/* Expandable Chat Panel */}
      {open && (
        <aside
          aria-label="J.A.R.V.I.S. Assistant Chat"
          className={`fixed right-4 z-40 flex h-[min(540px,76vh)] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl ${
            hudMode ? "bottom-28" : "bottom-20"
          } ${
            hudMode
              ? "border-sky-400/60 bg-[#06101d]/95 shadow-[0_0_40px_rgba(56,189,248,0.25)]"
              : "border-slate-700/90 bg-[#0d1420]/95"
          }`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between border-b px-4 py-3 ${
              hudMode
                ? "border-sky-500/30 bg-sky-950/35"
                : "border-slate-800 bg-slate-900/80"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                  hudMode
                    ? "border-sky-400/60 bg-sky-500/15"
                    : "border-blue-500/40 bg-blue-500/10"
                }`}
              >
                <JarvisEmblem className="h-7 w-7" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-white">
                  <span>J.A.R.V.I.S. ASSISTANT</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {groqLive && (
                    <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-sky-300 ring-1 ring-sky-400/40">
                      GROQ
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  {draft.stage === "idle"
                    ? "Full-Stack · AI, RAG & Agentic Systems"
                    : "Opportunity Intake · Taking Notes for Puneet"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleOpen}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              aria-label="Minimize J.A.R.V.I.S. Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Active Intake Progress Pill */}
          {draft.stage !== "idle" && (
            <div className="flex items-center justify-between border-b border-amber-500/25 bg-amber-500/10 px-4 py-1.5 font-mono text-[10px] text-amber-200">
              <span>
                INTAKE ACTIVE //{" "}
                {draft.opportunityType ? draft.opportunityType.toUpperCase() : "SCOPING"}
              </span>
              <button
                type="button"
                onClick={() => handleAction("cancel-intake")}
                className="text-amber-300 underline hover:text-white"
              >
                Reset
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? hudMode
                        ? "border border-amber-400/50 bg-amber-500/15 text-amber-100"
                        : "bg-blue-600 text-white"
                      : hudMode
                        ? "border border-sky-500/35 bg-sky-950/35 text-slate-200"
                        : "border border-slate-800 bg-slate-900/90 text-slate-200"
                  }`}
                >
                  <FormattedChatText text={msg.text} streaming={msg.streaming} />

                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1.5 border-t border-slate-700/60 pt-2">
                      {msg.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-1.5 text-[11px] text-slate-300"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Clarified Opportunity Brief Card */}
                  {msg.briefPreview && (
                    <div className="mt-2.5 rounded-lg border border-sky-400/40 bg-slate-950/80 p-3 text-[11px]">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold text-amber-300 uppercase">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Clarified Brief → {PROFILE.email}</span>
                      </div>
                      <div className="space-y-1 text-slate-300">
                        <p>
                          <strong className="text-white">Type:</strong>{" "}
                          {msg.briefPreview.opportunityType}
                        </p>
                        <p>
                          <strong className="text-white">From:</strong>{" "}
                          {msg.briefPreview.senderName} ({msg.briefPreview.senderEmail})
                        </p>
                        <p>
                          <strong className="text-white">Requirements:</strong>{" "}
                          {msg.briefPreview.scopeNotes}
                        </p>
                        {msg.briefPreview.clarifications &&
                          msg.briefPreview.clarifications.length > 0 && (
                            <p>
                              <strong className="text-white">Notes:</strong>{" "}
                              {msg.briefPreview.clarifications.join(" · ")}
                            </p>
                          )}
                      </div>
                    </div>
                  )}

                  {/* Quick-Choice Pills inside Bot Bubble */}
                  {msg.quickChoices && msg.quickChoices.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.quickChoices.map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => sendMessage(choice)}
                          className="rounded-md border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition-colors hover:bg-amber-500/20"
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Mailto Fallback Button if Resend Endpoint Not Set */}
                  {msg.mailtoFallback && (
                    <div className="mt-2.5">
                      <a
                        href={msg.mailtoFallback}
                        className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-blue-500"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Prepared Email App</span>
                      </a>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          disabled={sending && act.type === "send-brief"}
                          onClick={() => handleAction(act.type)}
                          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                            act.type === "send-brief"
                              ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                              : "border-sky-400/40 bg-sky-500/10 text-sky-200 hover:bg-sky-500/25"
                          }`}
                        >
                          {act.type === "send-brief" &&
                            (sending ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Send className="h-3 w-3" />
                            ))}
                          {act.type === "copy-email" && <Copy className="h-3 w-3" />}
                          {act.type === "download-resume" && <Download className="h-3 w-3" />}
                          {act.type.startsWith("jump-") && <ExternalLink className="h-3 w-3" />}
                          <span>
                            {sending && act.type === "send-brief" ? "Sending..." : act.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Prompt Chips (shown when idle) */}
          {draft.stage === "idle" && (
            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-800/80 px-3 py-2">
              {JARVIS_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-sky-400 hover:text-sky-200"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-800 bg-slate-950/70 px-3 py-2.5"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-slate-500" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={inputPlaceholder}
              className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            {isStreaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                aria-label="Stop generating"
                title="Stop streaming"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-rose-300 transition-colors hover:bg-rose-500/35"
              >
                <Square className="h-3 w-3 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send message"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300 transition-colors hover:bg-sky-500/35 disabled:opacity-40"
              >
                {sending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </form>
        </aside>
      )}
    </>
  );
}
