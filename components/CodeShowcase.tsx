"use client";

import { useInView } from "framer-motion";
import { Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { codeSnippets, profile } from "@/data/profile";
import { highlight } from "@/lib/highlight";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function CodeShowcase() {
  const [tab, setTab] = useState(0);
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const snip = codeSnippets[tab];

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(snip.code.length);
      return;
    }
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= snip.code.length) {
          clearInterval(id);
          return v;
        }
        return v + 2;
      });
    }, 16);
    return () => clearInterval(id);
  }, [inView, tab, snip.code.length]);

  const typing = n < snip.code.length;
  const heat = profile.githubContributions;

  return (
    <section id="code" className="section">
      <SectionHeading
        kicker="Code showcase"
        title="A look inside the workspace."
        text="Short, readable examples of the kind of code I write every day in Python, SQL and PySpark."
      />

      <Reveal>
        <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0C12] shadow-glow-blue">
          <div className="flex items-center gap-4 border-b border-white/10 bg-panel px-4 py-3">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-300/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <div role="tablist" aria-label="Code examples" className="flex gap-1 overflow-x-auto">
              {codeSnippets.map((s, i) => (
                <button
                  key={s.file}
                  role="tab"
                  aria-selected={i === tab}
                  onClick={() => setTab(i)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                    i === tab ? "bg-white/10 text-white" : "text-slate-500 hover:text-slate-200"
                  }`}
                >
                  {s.file}
                </button>
              ))}
            </div>
          </div>

          <div className="relative overflow-x-auto p-5 sm:p-7">
            <pre aria-hidden className="invisible whitespace-pre font-mono text-[13px] leading-6 sm:text-sm">
              {snip.code}
            </pre>
            <pre
              className="absolute inset-0 overflow-hidden whitespace-pre p-5 font-mono text-[13px] leading-6 text-slate-200 sm:p-7 sm:text-sm"
              aria-label={`${snip.file} source code`}
            >
              <code>
                {highlight(snip.code.slice(0, n), snip.lang)}
                {typing && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-neon" />}
              </code>
            </pre>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div className="card p-6">
            <p className="mb-3 font-mono text-sm text-slate-500">GitHub activity</p>
            {heat && heat.length > 0 ? (
              <div
                role="img"
                aria-label="GitHub contribution heatmap"
                className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto"
              >
                {heat.map((lvl, i) => (
                  <span
                    key={i}
                    className="h-3 w-3 rounded-[3px]"
                    style={{ background: ["#12151D", "#0e4a5a", "#0f7f95", "#19b4d0", "#22D3EE"][Math.min(4, Math.max(0, lvl))] }}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-slate-400">
                Heatmap hidden. Add your real contribution data to <code className="font-mono text-neon">githubContributions</code> in{" "}
                <code className="font-mono text-neon">data/profile.ts</code> to show it.
              </p>
            )}
          </div>
          <MagneticButton href={profile.github} external variant="ghost">
            <Github size={16} /> Visit GitHub profile
          </MagneticButton>
        </div>
      </Reveal>
    </section>
  );
}
