"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { PointerEvent, ReactNode, useRef } from "react";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  download?: boolean;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  download,
  external,
  type = "button",
  disabled,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 disabled:opacity-60";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-electric to-neon text-ink shadow-glow hover:shadow-[0_0_60px_-6px_rgba(34,211,238,0.8)]"
      : "border border-white/15 bg-white/[0.04] text-white hover:border-neon/50 hover:bg-white/[0.08]";
  const cls = `${base} ${styles} ${className}`;

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={onLeave} className="inline-block">
      {href ? (
        <a
          href={href}
          className={cls}
          download={download ? true : undefined}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
