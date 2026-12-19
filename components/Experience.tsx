"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useRef } from "react";
import { experience } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });

  return (
    <section id="experience" className="section">
      <SectionHeading kicker="Experience" title="Where I've built, shipped and improved data systems." />

      <div ref={ref} className="relative pl-10 sm:pl-14">
        <div aria-hidden className="absolute bottom-0 left-[15px] top-0 w-px bg-white/10 sm:left-[21px]" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-gradient-to-b from-electric to-neon sm:left-[21px]"
        />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} y={30}>
              <div className="relative">
                <span className="absolute -left-10 top-1 grid h-8 w-8 place-items-center rounded-full border border-neon/50 bg-ink text-neon shadow-glow sm:-left-14 sm:h-10 sm:w-10">
                  <Briefcase size={15} />
                </span>
                <div className="card p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-semibold">{job.role}</h3>
                    <span className="font-mono text-sm text-neon">{job.duration}</span>
                  </div>
                  <p className="mt-1 text-slate-400">{job.company}</p>

                  <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <List title="Key responsibilities" items={job.responsibilities} />
                    <List title="Projects delivered" items={job.projects} />
                    <List title="Technical achievements" items={job.achievements} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-2.5 font-mono text-xs text-slate-500">{title}</p>
      <ul className="space-y-2">
        {items.map((t, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
