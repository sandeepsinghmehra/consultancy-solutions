"use client";

import { useMemo, useState } from "react";

type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

const quickReplies = [
  "I need an AI automation roadmap.",
  "We want a SaaS starter platform.",
  "Can you estimate timeline and budget?",
];

function messageId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function buildAssistantReply(input: string): string {
  const text = input.toLowerCase();

  if (text.includes("automation")) {
    return "For automation-heavy projects, we usually start with a workflow audit, then design API/LLM orchestration and deliver a phased implementation plan.";
  }

  if (text.includes("saas") || text.includes("platform")) {
    return "A SaaS starter engagement typically includes auth, billing-ready architecture, role-based dashboard, and deployment baseline.";
  }

  if (text.includes("budget") || text.includes("timeline")) {
    return "Most engagements ship in 2-8 weeks depending on integrations, data readiness, and compliance requirements. Share your scope for an exact estimate.";
  }

  return "Thanks for sharing. We can map your requirements into a delivery roadmap covering architecture, build phases, and go-live support.";
}

export function AiChatAssistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi, I am the AI consultation assistant. Share your project goal and I will suggest a starting direction.",
    },
  ]);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  function sendMessage(text: string) {
    const cleaned = text.trim();
    if (!cleaned) {
      return;
    }

    const userMessage: Message = {
      id: messageId(),
      role: "user",
      text: cleaned,
    };
    const assistantMessage: Message = {
      id: messageId(),
      role: "assistant",
      text: buildAssistantReply(cleaned),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  }

  return (
    <section className="section-card rounded-3xl p-6">
      <h3 className="text-lg font-semibold text-primary">Instant AI Chat Assistant</h3>
      <p className="mt-1 text-sm text-muted">
        Use quick prompts or type your own question.
      </p>

      <div className="mt-4 space-y-2">
        {quickReplies.map((reply) => (
          <button
            key={reply}
            type="button"
            onClick={() => sendMessage(reply)}
            className="chip-neutral mr-2 rounded-full px-3 py-1.5 text-xs transition hover:brightness-110"
          >
            {reply}
          </button>
        ))}
      </div>

      <div className="panel-soft-strong mt-4 max-h-56 space-y-3 overflow-y-auto rounded-2xl p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[90%] rounded-xl px-3 py-2 text-sm ${
              message.role === "assistant"
                ? "message-assistant"
                : "message-user ml-auto"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about scope, timeline, or integrations..."
          className="field-control flex-1"
        />
        <button
          type="button"
          onClick={() => sendMessage(input)}
          disabled={!canSend}
          className="rounded-xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </section>
  );
}
