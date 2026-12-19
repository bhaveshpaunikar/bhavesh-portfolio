"use client";

import { useEffect, useRef } from "react";

const STAGES = ["Sources", "Ingestion", "Transformation", "Processing", "Data Warehouse", "Analytics"];
const STAGES_SHORT = ["Sources", "Ingest", "Transform", "Process", "Warehouse", "Analytics"];
const COUNTS = [3, 3, 3, 3, 2, 1];

interface PNode {
  x: number;
  y: number;
  stage: number;
  out: Seg[];
  phase: number;
}
interface Seg {
  a: PNode;
  b: PNode;
  mx: number;
}
interface Particle {
  seg: Seg;
  t: number;
  speed: number;
  size: number;
  cyan: boolean;
}
interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * Animated data pipeline:
 * Sources → Ingestion → Transformation → Processing → Data Warehouse → Analytics
 * Particles flow along glowing connection lines between nodes.
 */
export default function PipelineBackground({
  dense = true,
  labels = true,
}: {
  dense?: boolean;
  labels?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let nodes: PNode[][] = [];
    let segs: Seg[] = [];
    let particles: Particle[] = [];
    let dust: Dust[] = [];

    const respawn = (p: Particle) => {
      const first = nodes[0];
      const n = first[Math.floor(Math.random() * first.length)];
      p.seg = n.out[Math.floor(Math.random() * n.out.length)];
      p.t = 0;
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = COUNTS.map((c, s) =>
        Array.from({ length: c }, (_, k) => ({
          x: w * (0.06 + (0.88 * s) / (COUNTS.length - 1)),
          y: h * (0.5 + (k - (c - 1) / 2) * 0.2),
          stage: s,
          out: [],
          phase: Math.random() * Math.PI * 2,
        }))
      );
      segs = [];
      for (let s = 0; s < nodes.length - 1; s++) {
        for (const a of nodes[s]) {
          for (const b of nodes[s + 1]) {
            const seg: Seg = { a, b, mx: (a.x + b.x) / 2 };
            a.out.push(seg);
            segs.push(seg);
          }
        }
      }
      const count = Math.round((dense ? 46 : 20) * Math.min(1, Math.max(0.45, w / 1200)));
      particles = Array.from({ length: count }, () => {
        const p: Particle = {
          seg: segs[0],
          t: Math.random(),
          speed: 0.0022 + Math.random() * 0.004,
          size: 1.2 + Math.random() * 1.6,
          cyan: Math.random() > 0.35,
        };
        respawn(p);
        p.t = Math.random();
        return p;
      });
      dust = Array.from({ length: dense ? 44 : 22 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 0.3,
      }));
    };

    const bez = (s: Seg, t: number): [number, number] => {
      const u = 1 - t;
      const x = u * u * u * s.a.x + 3 * u * u * t * s.mx + 3 * u * t * t * s.mx + t * t * t * s.b.x;
      const y = u * u * u * s.a.y + 3 * u * u * t * s.a.y + 3 * u * t * t * s.b.y + t * t * t * s.b.y;
      return [x, y];
    };

    const draw = (time: number, advance: boolean) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      // connection lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(59,130,246,0.17)";
      for (const s of segs) {
        ctx.beginPath();
        ctx.moveTo(s.a.x, s.a.y);
        ctx.bezierCurveTo(s.mx, s.a.y, s.mx, s.b.y, s.b.x, s.b.y);
        ctx.stroke();
      }

      // dust
      ctx.fillStyle = "rgba(148,200,255,0.35)";
      for (const d of dust) {
        if (advance) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = w;
          if (d.x > w) d.x = 0;
          if (d.y < 0) d.y = h;
          if (d.y > h) d.y = 0;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const col of nodes) {
        for (const n of col) {
          const pulse = 0.5 + 0.5 * Math.sin(time / 900 + n.phase);
          ctx.beginPath();
          ctx.fillStyle = `rgba(34,211,238,${0.05 + 0.06 * pulse})`;
          ctx.arc(n.x, n.y, 12 + 3 * pulse, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.strokeStyle = "rgba(34,211,238,0.65)";
          ctx.arc(n.x, n.y, 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.fillStyle = "rgba(255,255,255,0.85)";
          ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // stage labels
      if (labels) {
        const names = w < 720 ? STAGES_SHORT : STAGES;
        ctx.font = `${w < 720 ? 10 : 12}px ui-monospace, monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(148,163,184,0.55)";
        names.forEach((name, s) => {
          ctx.fillText(name, nodes[s][0].x, h * 0.93);
        });
      }

      // flowing particles
      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        if (advance) {
          p.t += p.speed;
          if (p.t >= 1) {
            const out = p.seg.b.out;
            if (out.length) {
              p.seg = out[Math.floor(Math.random() * out.length)];
              p.t = 0;
            } else {
              respawn(p);
            }
          }
        }
        const [x, y] = bez(p.seg, Math.min(p.t, 1));
        const rgb = p.cyan ? "34,211,238" : "96,165,250";
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb},0.14)`;
        ctx.arc(x, y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb},0.95)`;
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (visible && !document.hidden) draw(time, true);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) {
      draw(0, false);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(0, false);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [dense, labels]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
