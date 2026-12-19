"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Database, Gauge, Puzzle, ShieldCheck, Workflow, Zap } from "lucide-react";
import { useState } from "react";
import { about } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const icons = {
  workflow: Workflow,
  shield: ShieldCheck,
  gauge: Gauge,
  zap: Zap,
  database: Database,
  puzzle: Puzzle,
} as const;

export default function About() {
  const [idx, setIdx] = useState(0);
  const m = about.milestones[idx];

  return (
    <section id="about" className="section">
      <SectionHeading
        kicker="About me"
        title="Pipelines you can trust, built by someone who cares how data behaves."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-slate-400">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.pillars.map((p, i) => {
            const Icon = icons[p.icon as keyof typeof icons];
            return (
              <Reveal key={p.title} delay={i * 0.05}>
                <TiltCard className="h-full p-5">
                  <Icon className="mb-3 text-neon" size={22} />
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* interactive timeline */}
      <Reveal className="mt-20">
        <div className="card p-6 sm:p-8">
          <p className="mb-6 font-mono text-sm text-slate-500">My journey — select a stage</p>
          <div role="tablist" aria-label="Experience timeline" className="relative flex items-start justify-between gap-2">
            <div aria-hidden className="absolute left-0 right-0 top-[11px] h-px bg-white/10" />
            <motion.div
              aria-hidden
              className="absolute left-0 top-[11px] h-px bg-gradient-to-r from-electric to-neon"
              animate={{ width: `${(idx / (about.milestones.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {about.milestones.map((ms, i) => (
              <button
                key={ms.period}
                role="tab"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className="relative flex flex-1 flex-col items-center gap-3 text-center first:items-start last:items-end"
              >
                <span
                  className={`h-[23px] w-[23px] rounded-full border-2 transition-all ${
                    i <= idx ? "border-neon bg-neon/30" : "border-white/20 bg-ink"
                  } ${i === idx ? "shadow-glow" : ""}`}
                />
                <span className={`font-mono text-xs ${i === idx ? "text-neon" : "text-slate-500"}`}>{ms.period}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 min-h-[110px]" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-2xl font-semibold">{m.title}</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">{m.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
