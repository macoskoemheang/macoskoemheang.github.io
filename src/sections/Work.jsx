import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { TiltCard } from "../components/TiltCard";
import { PROJECTS } from "../data/projects";

const TAG_COLOR = {
  Banking: "var(--accent-2)",
  FinTech: "var(--accent)",
  "Real-time": "var(--accent-warm)",
};

const SECTIONS = [
  { key: "problem", label: "Problem", icon: "?" },
  { key: "approach", label: "Approach", icon: "→" },
  { key: "impact", label: "Impact", icon: "✓" },
];

export function Work() {
  return (
    <section id="work" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark num="04" path="work/" label="Selected work" subtitle="Products I've built, what problem they solved, and what changed because of them." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => {
          const featured = i === 0;
          const color = TAG_COLOR[p.tag] || "var(--accent)";
          return (
            <Reveal key={p.title} delay={i * 110} className={featured ? "md:col-span-2" : ""}>
              <TiltCard className="pf-glass rounded-xl p-6 flex flex-col h-full">
                <span
                  className="pf-card-accent"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
                  aria-hidden="true"
                />
                <div className="pf-file-bar" style={{ borderRadius: "12px 12px 0 0" }}>
                  <span className="pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
                    {p.file}
                  </span>
                  <div className="flex items-center gap-2">
                    {featured && <span className="pf-featured-badge">★ FEATURED</span>}
                    <span
                      className="pf-mono text-[10px] px-2 py-1 rounded-sm inline-flex items-center flex-none"
                      style={{ background: "var(--surface-2)", color }}
                    >
                      <span className="pf-tag-dot" />
                      {p.tag}
                    </span>
                  </div>
                </div>

                <h3 className={`pf-display font-bold mb-1 ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                  {p.title}
                </h3>
                <p className="pf-mono text-[11px] mb-5" style={{ color }}>
                  {p.period}
                </p>

                <div className={`text-sm flex-1 grid gap-4 ${featured ? "md:grid-cols-3" : ""}`}>
                  {SECTIONS.map((s) => (
                    <div key={s.key}>
                      <p className="pf-mono text-[11px] mb-1.5 flex items-center gap-2" style={{ color: "var(--accent)" }}>
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-md text-[10px]"
                          style={{ background: "rgba(67,217,195,0.1)", border: "1px solid rgba(67,217,195,0.25)" }}
                        >
                          {s.icon}
                        </span>
                        {s.label}
                      </p>
                      <p className="leading-relaxed" style={{ color: "var(--text-dim)" }}>
                        {p[s.key]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-5" style={{ borderTop: "1px solid var(--line)" }}>
                  {p.stack.map((s) => (
                    <span key={s} className="pf-skill-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
