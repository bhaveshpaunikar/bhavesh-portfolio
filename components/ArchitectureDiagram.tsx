import { Fragment } from "react";

/** Animated left-to-right architecture flow. */
export default function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <div
      role="img"
      aria-label={`Architecture: ${steps.join(" to ")}`}
      className="flex items-center overflow-x-auto rounded-xl border border-white/10 bg-ink/60 p-4"
    >
      {steps.map((s, i) => (
        <Fragment key={`${s}-${i}`}>
          <div className="shrink-0 rounded-lg border border-neon/30 bg-neon/[0.06] px-3.5 py-2.5 font-mono text-xs text-cyan-100">
            {s}
          </div>
          {i < steps.length - 1 && (
            <div aria-hidden className="relative h-px w-10 shrink-0 overflow-hidden bg-white/15">
              <span className="absolute inset-y-0 w-4 animate-flow bg-gradient-to-r from-transparent via-neon to-transparent" />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
