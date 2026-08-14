import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { TiltCard } from "../components/TiltCard";
import { PROJECTS } from "../data/projects";

const TAG_COLOR = {
  Banking: "var(--accent-2)",
  FinTech: "var(--accent)",
  "Real-time": "var(--accent-warm)",
};

export function Work() {
  return (
    <section id="work" className="relative z-10 max-w-5xl mx-auto px-6 py-10">
      <SectionMark path="work/" label="Selected Work" />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 110}>
            <TiltCard className="pf-glass rounded-md p-6 flex flex-col h-full">
              <div className="pf-file-bar">
                <span className="pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
                  {p.file}
                </span>
                <span
                  className="pf-mono text-[10px] px-2 py-1 rounded-sm inline-flex items-center flex-none"
                  style={{ background: "var(--surface-2)", color: TAG_COLOR[p.tag] || "var(--accent)" }}
                >
                  <span className="pf-tag-dot" />
                  {p.tag}
                </span>
              </div>

              <h3 className="pf-display text-lg font-semibold mb-1">{p.title}</h3>
              <p className="pf-mono text-[11px] mb-4" style={{ color: "var(--text-dim)" }}>
                {p.period}
              </p>

              <div className="space-y-3.5 text-sm flex-1">
                <p>
                  <span className="pf-mono text-[11px] block mb-1" style={{ color: "var(--accent)" }}>
                    ## Problem
                  </span>
                  <span style={{ color: "var(--text-dim)" }}>{p.problem}</span>
                </p>
                <p>
                  <span className="pf-mono text-[11px] block mb-1" style={{ color: "var(--accent)" }}>
                    ## Approach
                  </span>
                  <span style={{ color: "var(--text-dim)" }}>{p.approach}</span>
                </p>
                <p>
                  <span className="pf-mono text-[11px] block mb-1" style={{ color: "var(--accent)" }}>
                    ## Impact
                  </span>
                  <span style={{ color: "var(--text-dim)" }}>{p.impact}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {p.stack.map((s) => (
                  <span key={s} className="pf-chip px-2 py-1 rounded-sm">
                    {s}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
