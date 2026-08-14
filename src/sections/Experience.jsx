import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { EXPERIENCE } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark path="experience.log" label="Experience" />
      <div className="pf-timeline max-w-3xl">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 100} className="pf-timeline-item">
            <span className="pf-timeline-dot" />
            <p className="pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
              <span style={{ color: "var(--accent-warm)" }}>commit</span> {e.hash}
            </p>
            <p className="pf-mono text-[11px] mt-1" style={{ color: "var(--text-dim)" }}>
              Author: Koemheang Am &nbsp;·&nbsp; Date: <span style={{ color: "var(--accent)" }}>{e.tc}</span>
            </p>
            <h3 className="pf-display text-base font-semibold mt-3">{e.role}</h3>
            <p className="pf-mono text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>
              {e.org}
            </p>
            <p className="text-sm mt-3 leading-relaxed max-w-xl" style={{ color: "var(--text-dim)" }}>
              {e.desc}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {e.stack.map((s) => (
                <span key={s} className="pf-chip px-2 py-1 rounded-sm">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
