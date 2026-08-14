import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { TiltCard } from "../components/TiltCard";
import { SKILLS } from "../data/skills";

export function Skills() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark path="build.gradle.kts" label="Stack" />
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {SKILLS.map((s, i) => (
          <Reveal key={s.group} delay={i * 90}>
            <TiltCard className="pf-glass rounded-md p-5 h-full">
              <p className="pf-mono text-[11px] mb-4" style={{ color: "var(--text-dim)" }}>
                <span style={{ color: "var(--accent)" }}>//</span> {s.group}
              </p>
              <ul className="space-y-2 text-sm pf-mono" style={{ color: "var(--text-dim)" }}>
                {s.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span style={{ color: "var(--accent)" }}>▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
