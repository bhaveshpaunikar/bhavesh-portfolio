"use client";

import { Download, Github, Linkedin, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { profile } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import PipelineBackground from "./PipelineBackground";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        setMsg("Thanks — your message was sent. I'll reply soon.");
        form.reset();
      } else if (res.status === 501) {
        // email service not configured yet → open the visitor's mail app instead
        const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${body}`;
        setStatus("idle");
      } else {
        const j = await res.json().catch(() => ({}));
        setStatus("error");
        setMsg(j.error && j.error !== "not_configured" ? j.error : "Could not send your message. Please email me directly.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error. Please try again or email me directly.");
    }
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition-colors focus:border-neon/60";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 opacity-60" aria-hidden>
        <PipelineBackground dense={false} labels={false} />
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-electric/15 blur-[120px]" />

      <div className="section relative">
        <Reveal className="mb-14 max-w-3xl">
          <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            Have a Data Challenge? <span className="text-gradient">Let&apos;s Engineer the Solution.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-slate-400">
            Open to full-time roles and freelance projects worldwide. Tell me what you&apos;re working on.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-4">
              {[
                { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { Icon: Linkedin, label: "LinkedIn", value: profile.linkedin.replace("https://", ""), href: profile.linkedin },
                { Icon: Github, label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github },
              ].map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="card flex items-center gap-4 p-4 transition-colors hover:border-neon/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500">{label}</span>
                    <span className="block truncate">{value}</span>
                  </span>
                </a>
              ))}
              <div className="pt-3">
                <MagneticButton href={profile.resumeUrl} download>
                  <Download size={16} /> Download Resume
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="card space-y-4 bg-surface/80 p-6 backdrop-blur-md sm:p-8" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm text-slate-400">Name</span>
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={input} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm text-slate-400">Email</span>
                  <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" className={input} />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm text-slate-400">Message</span>
                <textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Tell me about your data challenge…" className={`${input} resize-y`} />
              </label>
              {/* honeypot — bots fill this, humans never see it */}
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton type="submit" disabled={status === "sending"}>
                  <Send size={16} /> {status === "sending" ? "Sending…" : "Send message"}
                </MagneticButton>
                <p role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-rose-300" : "text-emerald-300"}`}>
                  {msg}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
