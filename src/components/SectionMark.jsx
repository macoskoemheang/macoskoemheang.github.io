import { Reveal } from "./Reveal";

export function SectionMark({ path, label, num, subtitle }) {
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        {num && <span className="pf-section-num">{num}</span>}
        <span className="pf-mono text-xs" style={{ color: "var(--text-dim)" }}>
          <span style={{ color: "var(--accent)" }}>//</span> {path}
        </span>
        <span className="h-px flex-1" style={{ background: "linear-gradient(90deg, var(--line-strong), transparent)" }} />
      </div>
      <h2 className="pf-display text-3xl sm:text-4xl font-bold tracking-tight">{label}</h2>
      {subtitle && (
        <p className="mt-2 max-w-xl text-sm sm:text-base" style={{ color: "var(--text-dim)" }}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
