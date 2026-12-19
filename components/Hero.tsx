"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, ArrowRight, Database, Download, HardDrive, MapPin, Workflow } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { floatingSnippets, profile } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import PipelineBackground from "./PipelineBackground";

const snippetPos = [
  "left-[44%] top-[16%]",
  "left-[6%] top-[80%]",
  "right-[4%] top-[12%]",
  "right-[26%] top-[86%]",
  "left-[38%] top-[62%]",
  "left-[52%] top-[92%]",
];

const chips = [
  { label: "Pipelines", Icon: Workflow, pos: "-left-2 top-[14%] sm:-left-10", depth: 26 },
  { label: "SQL", Icon: Database, pos: "-right-1 top-[8%] sm:-right-8", depth: -22 },
  { label: "Streaming", Icon: Activity, pos: "-right-2 bottom-[22%] sm:-right-12", depth: 34 },
  { label: "Warehouse", Icon: HardDrive, pos: "-left-1 bottom-[10%] sm:-left-8", depth: -30 },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // single orchestrated page-load sequence
      gsap.from("[data-hero]", { y: 36, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.09, delay: 0.15 });
      gsap.from("[data-photo]", { scale: 0.9, opacity: 0, duration: 1.4, ease: "power3.out", delay: 0.25 });
      gsap.from("[data-chip]", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.7)", stagger: 0.12, delay: 0.9 });
      // background parallax on scroll
      gsap.to("[data-parallax]", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);

    const onMove = (e: MouseEvent) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((n) => {
        const d = parseFloat(n.dataset.depth || "0");
        gsap.to(n, { x: cx * d, y: cy * d, duration: 0.9, ease: "power3.out", overwrite: "auto" });
      });
    };
    if (fine) window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-70" />
      <div data-parallax aria-hidden className="absolute inset-0">
        <PipelineBackground />
      </div>
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/4 h-[440px] w-[440px] rounded-full bg-electric/20 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-neon/10 blur-[130px]" />

      {floatingSnippets.map((s, i) => (
        <div
          key={s}
          aria-hidden
          data-depth={i % 2 ? 18 : -18}
          className={`absolute hidden lg:block ${snippetPos[i % snippetPos.length]}`}
        >
          <div
            className="animate-float rounded-md border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-cyan-200/40"
            style={{ animationDelay: `${i * 0.9}s` }}
          >
            {s}
          </div>
        </div>
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT */}
        <div>
          <div data-hero className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-3.5 py-1.5 text-sm font-medium text-cyan-100">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
              </span>
              {profile.experience} Experience
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={14} /> {profile.location} · {profile.availability}
            </span>
          </div>

          <h1 data-hero className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            {profile.headlineLead} <span className="text-gradient">{profile.headlineAccent}</span>
          </h1>

          <p data-hero className="mt-6 text-xl text-white">
            {profile.name} <span className="text-slate-500">/</span> <span className="text-neon">{profile.title}</span>
          </p>
          <p data-hero className="mt-4 max-w-xl text-lg leading-relaxed text-slate-400">
            {profile.intro}
          </p>

          <div data-hero className="mt-9 flex flex-wrap gap-4">
            <MagneticButton href="#projects">
              Explore My Work <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href={profile.resumeUrl} variant="ghost" download>
              <Download size={16} /> Download Resume
            </MagneticButton>
          </div>

          <p data-hero className="mt-10 font-mono text-sm text-slate-500">
            {profile.tagline}
          </p>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto w-[min(78vw,430px)]" data-photo>
          <div className="relative aspect-square">
            <div aria-hidden className="absolute -inset-6 rounded-full bg-gradient-to-br from-neon/25 to-electric/25 blur-3xl" />
            <div
              aria-hidden
              className="absolute -inset-[3px] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#22D3EE,#3B82F6,transparent_55%,#22D3EE)]"
            />
            <div className="absolute inset-0 overflow-hidden rounded-full border border-white/10 bg-ink">
              <Image
                src={profile.photo}
                alt={`${profile.name}, ${profile.title}`}
                fill
                priority
                sizes="(max-width: 640px) 78vw, 430px"
                className="origin-[54%_60%] scale-[1.3] object-cover"
              />
              <div aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-t from-ink/50 via-transparent to-neon/10" />
            </div>

            {chips.map(({ label, Icon, pos, depth }) => (
              <div key={label} data-chip className={`absolute ${pos}`}>
                <div data-depth={depth}>
                  <div className="animate-float flex items-center gap-2 rounded-xl border border-white/10 bg-ink/80 px-3 py-2 font-mono text-xs text-slate-200 shadow-glow backdrop-blur-md">
                    <Icon size={14} className="text-neon" />
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-slate-500 sm:flex"
      >
        scroll
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-neon to-transparent" />
      </a>
    </section>
  );
}
