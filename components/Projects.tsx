"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Project, projects } from "@/data/profile";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="section">
      <SectionHeading
        kicker="Projects"
        title="Real-world data systems, end to end."
        text="Six case studies. Select one to see the problem, architecture, approach and impact. Content is editable placeholder text."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.07}>
            <TiltCard className="h-full">
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="flex h-full w-full flex-col p-6 text-left"
                aria-haspopup="dialog"
                data-cursor
              >
                <span className="mb-4 inline-flex w-fit items-center rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
                  Editable placeholder
                </span>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.summary}</p>

                <div className="mt-5 flex items-center gap-1.5" aria-hidden>
                  {p.architecture.map((_, k) => (
                    <span key={k} className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                      {k < p.architecture.length - 1 && <span className="h-px w-4 bg-white/20" />}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>

                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-neon">
                  View case study <ArrowUpRight size={15} />
                </span>
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const blocks: [string, string][] = [
    ["Business problem", p.problem],
    ["Technical challenge", p.challenge],
    ["My approach", p.approach],
    ["Solution implemented", p.solution],
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-panel p-6 shadow-glow-blue sm:rounded-3xl sm:p-10"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
        >
          <X size={18} />
        </button>

        <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
          Editable placeholder
        </span>
        <h3 id="project-title" className="mt-4 pr-10 text-3xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-2 text-slate-400">{p.summary}</p>

        <div className="mt-8">
          <p className="mb-3 font-mono text-sm text-neon">Architecture</p>
          <ArchitectureDiagram steps={p.architecture} />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {blocks.map(([label, text]) => (
            <div key={label}>
              <p className="mb-1.5 font-mono text-sm text-neon">{label}</p>
              <p className="leading-relaxed text-slate-300">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-neon/20 bg-neon/[0.05] p-5">
          <p className="mb-1.5 font-mono text-sm text-neon">Measurable business impact</p>
          <p className="leading-relaxed text-slate-200">{p.impact}</p>
        </div>

        <div className="mt-8">
          <p className="mb-3 font-mono text-sm text-neon">Technologies used</p>
          <div className="flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>

        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium hover:border-neon/50"
        >
          <Github size={16} /> View on GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}
