import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { TiltCard } from "../components/TiltCard";
import { SKILLS } from "../data/skills";

const ICONS = ["📱", "🧱", "📡", "🔌", "🗄", "🔐", "🛠"];

export function Skills() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark num="02" path="build.gradle.kts" label="Tech stack" subtitle="The tools I reach for to take an app from idea to production." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILLS.map((s, i) => (
          <Reveal
            key={s.group}
            delay={i * 90}
            className={i === SKILLS.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}
          >
            <TiltCard className="pf-glass rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="pf-icon-box text-base" aria-hidden="true">
                    {ICONS[i % ICONS.length]}
                  </span>
                  <p className="pf-display font-semibold tracking-wide text-sm">{s.group}</p>
                </div>
                <span className="pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
                  {String(s.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="pf-skill-chip">
                    {item}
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
