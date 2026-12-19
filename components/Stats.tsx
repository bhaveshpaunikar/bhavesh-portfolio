"use client";

import { animate, useInView } from "framer-motion";
import { Boxes, CalendarClock, HardDrive, Rocket, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/profile";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const icons = { calendar: CalendarClock, rocket: Rocket, workflow: Workflow, boxes: Boxes, harddrive: HardDrive } as const;

function Counter({ value, suffix }: { value: number | null; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || value === null) return;
    const c = animate(0, value, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {value === null ? "[XX]" : n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="section py-16 md:py-20">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s, i) => {
          const Icon = icons[s.icon as keyof typeof icons];
          return (
            <Reveal key={s.label} delay={i * 0.06}>
              <TiltCard className="h-full p-6">
                <Icon size={20} className="mb-5 text-neon" />
                <p className="font-mono text-4xl font-semibold tracking-tight text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
