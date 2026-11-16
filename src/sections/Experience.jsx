import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { EXPERIENCE } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark num="03" path="experience.log" label="Experience" subtitle="Five roles across banking, fintech, and real-time media." />
      <div className="pf-timeline max-w-4xl">
        {EXPERIENCE.map((e, i) => {
          const current = e.tc.includes("Present");
          return (
            <Reveal key={e.role + e.org} delay={i * 100} className="pf-timeline-item">
              <span className={`pf-timeline-dot ${current ? "pf-pulse" : ""}`} />
              <div className={`pf-exp-card ${current ? "pf-current" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
                    <span style={{ color: "var(--accent-warm)" }}>commit</span> {e.hash}
                  </p>
                  <div className="flex items-center gap-2">
                    {current && (
                      <span className="pf-badge-now">
                        <span className="pf-tag-dot" style={{ marginRight: 0 }} />
                        CURRENT
                      </span>
                    )}
                    <span className="pf-mono text-[11px]" style={{ color: "var(--accent)" }}>
                      {e.tc}
                    </span>
                  </div>
                </div>
                <h3 className="pf-display text-lg sm:text-xl font-semibold mt-3">{e.role}</h3>
                <p className="pf-mono text-xs mt-1" style={{ color: "var(--accent-2)" }}>
                  @ {e.org}
                </p>
                <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {e.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {e.stack.map((s) => (
                    <span key={s} className="pf-skill-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
