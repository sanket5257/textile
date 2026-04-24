"use client";

import { useState } from "react";

const topics = ["General enquiry", "Partnership", "Sourcing & orders", "Careers"];

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="flex flex-col gap-5 text-[#efe7d9]"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.16em] text-[#efe7d9]/70">
            Name
          </span>
          <input
            required
            type="text"
            placeholder="Jane Doe"
            className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#efe7d9] placeholder:text-[#efe7d9]/45 focus:border-white/45 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.16em] text-[#efe7d9]/70">
            Email
          </span>
          <input
            required
            type="email"
            placeholder="you@studio.com"
            className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#efe7d9] placeholder:text-[#efe7d9]/45 focus:border-white/45 focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.16em] text-[#efe7d9]/70">
          Company
        </span>
        <input
          type="text"
          placeholder="Atelier, brand or studio"
          className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#efe7d9] placeholder:text-[#efe7d9]/45 focus:border-white/45 focus:outline-none"
        />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.16em] text-[#efe7d9]/70">
          Topic
        </span>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const active = t === topic;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition ${
                  active
                    ? "border-[#efe7d9] bg-[#efe7d9] text-[#1a1a1a]"
                    : "border-white/30 text-[#efe7d9]/80 hover:border-white/60"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.16em] text-[#efe7d9]/70">
          Message
        </span>
        <textarea
          required
          rows={5}
          placeholder="Tell us about your project, timelines, and what you're making…"
          className="resize-none rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#efe7d9] placeholder:text-[#efe7d9]/45 focus:border-white/45 focus:outline-none"
        />
      </label>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#efe7d9]/65">
          We reply within two working days.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#efe7d9] px-7 py-3 text-sm font-medium uppercase tracking-[0.14em] text-[#1a1a1a] transition hover:bg-white"
        >
          {sent ? "Message sent" : "Send message"}
          <svg width="14" height="11" viewBox="0 0 16 12" fill="none">
            <path
              d="M1 6H15M15 6L10 1M15 6L10 11"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}
