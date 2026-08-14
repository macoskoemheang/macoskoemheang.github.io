import { Reveal } from "./Reveal";

export function SectionMark({ path, label }) {
  return (
    <Reveal className="flex items-center gap-3 mb-10">
      <span className="pf-mono text-xs" style={{ color: "var(--text-dim)" }}>
        <span style={{ color: "var(--accent)" }}>//</span> {path}
      </span>
      <span className="h-px flex-1" style={{ background: "var(--line)" }} />
      <h2 className="pf-display text-2xl font-semibold tracking-tight">{label}</h2>
    </Reveal>
  );
}
