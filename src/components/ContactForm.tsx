"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!name || !email || !message) return;
    // No backend wired up — opens the user's mail client with the message.
    // Swap this for a real handler (Formspree, Resend, an API route, etc).
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    const subj = encodeURIComponent(subject || "Hello from Navindu Stories");
    window.location.href = `mailto:${site.email}?subject=${subj}&body=${body}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-black/10 bg-white/50 px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-700/40 focus:border-amber/60 focus:ring-2 focus:ring-amber/20 dark:border-white/10 dark:bg-white/5 dark:text-paper-50 dark:placeholder:text-paper-100/30 dark:focus:border-steel/60 dark:focus:ring-steel/20";

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-black/5 bg-white/50 p-10 text-center dark:border-white/5 dark:bg-white/[0.03]">
        <CheckCircle2 className="h-10 w-10 text-aurora" />
        <h3 className="mt-4 font-display text-xl font-medium text-ink-900 dark:text-paper-50">
          Thanks, {name.split(" ")[0] || "there"}.
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink-700/70 dark:text-paper-100/60">
          Your message has been handed to your mail app. I read everything and reply
          as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 text-sm font-medium text-amber-deep dark:text-amber-soft"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/5 bg-white/50 p-6 dark:border-white/5 dark:bg-white/[0.03] sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-journal text-ink-700/60 dark:text-paper-100/50">
            Name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-journal text-ink-700/60 dark:text-paper-100/50">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="subject" className="mb-1.5 block font-mono text-[11px] uppercase tracking-journal text-ink-700/60 dark:text-paper-100/50">
          Subject
        </label>
        <input
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={field}
          placeholder="What's this about?"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block font-mono text-[11px] uppercase tracking-journal text-ink-700/60 dark:text-paper-100/50">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className={field + " resize-none"}
          placeholder="Tell me about your idea, project, or just say hello…"
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!name || !email || !message}
        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-paper-50 dark:text-ink-950 dark:hover:bg-paper-100"
      >
        Send message
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}
