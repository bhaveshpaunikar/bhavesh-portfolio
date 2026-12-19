import { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <p className="mb-4 inline-flex items-center gap-2 font-mono text-sm text-neon">
        <span className="h-px w-8 bg-neon/60" />
        {kicker}
      </p>
      <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">{text}</p>}
    </Reveal>
  );
}
