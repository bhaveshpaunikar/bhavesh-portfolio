"use client";

import { Boxes, Cloud, Code2, Database, Layers } from "lucide-react";
import { skillCategories } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const icons = { layers: Layers, code: Code2, cloud: Cloud, boxes: Boxes, database: Database } as const;

export default function Skills() {
  const cats = skillCategories
    .map((c) => ({ ...c, items: c.items.filter((i) => i.use) }))
    .filter((c) => c.items.length > 0);

  return (
    <section id="skills" className="section">
      <SectionHeading
        kicker="Technical skills"
        title="The stack I use to move, shape and serve data."
        text="Grouped by what each tool does in a pipeline. Hover a card to explore."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {cats.map((c, i) => {
          const Icon = icons[c.icon as keyof typeof icons];
          return (
            <Reveal key={c.id} delay={i * 0.06} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <TiltCard className="h-full p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-xs text-slate-500">{c.items.length} tools</span>
                </div>
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.items.map((s) => (
                    <li
                      key={s.name}
                      className="chip transition-all duration-200 hover:-translate-y-0.5 hover:border-neon/50 hover:bg-neon/10 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
