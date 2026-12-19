"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Search, TrendingUp, Wrench } from "lucide-react";
import { useState } from "react";
import { problems } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  { key: "problem", label: "Problem", Icon: AlertTriangle, color: "text-rose-300 border-rose-300/30 bg-rose-300/10" },
  { key: "rootCause", label: "Root cause", Icon: Search, color: "text-amber-300 border-amber-300/30 bg-amber-300/10" },
  { key: "approach", label: "Engineering approach", Icon: Wrench, color: "text-sky-300 border-sky-300/30 bg-sky-300/10" },
  { key: "solution", label: "Solution", Icon: CheckCircle2, color: "text-neon border-neon/30 bg-neon/10" },
  { key: "impact", label: "Business impact", Icon: TrendingUp, color: "text-emerald-300 border-emerald-300/30 bg-emerald-300/10" },
] as const;

export default function Problems() {
  const [idx, setIdx] = useState(0);
  const cur = problems[idx];

  return (
    <section id="problems" className="section">
      <SectionHeading
        kicker="Problems I solve"
        title="Complex Problems. Engineered Solutions."
        text="Pick a challenge to follow it from problem to impact. These are editable examples — replace them with your own experience."
      />

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <Reveal>
          <div role="tablist" aria-label="Engineering problems" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {problems.map((p, i) => (
              <button
                key={p.title}
                role="tab"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm transition-all lg:shrink ${
                  i === idx
                    ? "border-neon/50 bg-neon/10 text-white shadow-glow"
                    : "border-white/10 bg-surface text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
        </Reveal>

        <div role="tabpanel" className="relative">
          <AnimatePresence mode="wait">
            <motion.ol
              key={idx}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              variants={{ show: { transition: { staggerChildren: 0.09 } } }}
              className="relative space-y-4"
            >
              <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-gradient-to-b from-rose-300/40 via-neon/40 to-emerald-300/40" />
              {steps.map(({ key, label, Icon, color }) => (
                <motion.li
                  key={key}
                  variants={{ hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0 } }}
                  className="relative flex gap-4"
                >
                  <span className={`z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border ${color}`}>
                    <Icon size={18} />
                  </span>
                  <div className="card flex-1 p-5">
                    <p className="font-mono text-xs text-slate-500">{label}</p>
                    <p className="mt-1.5 leading-relaxed text-slate-200">{cur[key]}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
