import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { EDUCATION, LANGUAGES } from "../data/education";
import { ACHIEVEMENTS } from "../data/achievements";

export function About() {
  return (
    <section id="about" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark num="01" path="about.md" label="About me" />
      <div className="grid md:grid-cols-5 gap-8">
        <Reveal delay={80} className="md:col-span-3 flex flex-col gap-6">
          <p className="text-base sm:text-[1.05rem] leading-relaxed" style={{ color: "var(--text-dim)" }}>
            I'm a mobile applications developer with over five years of experience across{" "}
            <span style={{ color: "var(--text)" }}>Android and Flutter</span>, working in Kotlin and Dart.
            Earlier roles took me through live-streaming SDKs at Loma Technology, voice/video calling at
            Dr TECH, an earlier stint on Wing Bank's Flutter banking app, and a social platform at IG Group
            Technology.
          </p>
          <div className="pf-highlight">
            <p className="pf-mono text-[11px] mb-2" style={{ color: "var(--accent)" }}>
              ▸ CURRENTLY
            </p>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text)" }}>
              Senior Mobile Developer at Wing Bank Co., Ltd., building the Loan Origination System (LOS) that
              district bankers use to process loans, covering the full lifecycle from customer onboarding to
              disbursement.
            </p>
          </div>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-dim)" }}>
            I care about delivering on time without cutting corners on quality, and I'm comfortable leading a
            small team through code review and REST API integration work.
          </p>

          <div className="pf-info-card">
            <p className="pf-info-label">★ ACHIEVEMENTS</p>
            <ul className="space-y-3">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <span className="pf-mono text-xs mt-0.5" style={{ color: "var(--accent-warm)" }}>
                    ◆
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                      {a.title}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                      {a.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={180} className="md:col-span-2 flex flex-col gap-4">
          <div className="pf-info-card">
            <p className="pf-info-label">◉ ROLE</p>
            <p className="pf-display font-semibold" style={{ color: "var(--text)" }}>
              Senior Mobile Developer
            </p>
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>
              Android · Flutter · Phnom Penh
            </p>
          </div>
          <div className="pf-info-card">
            <p className="pf-info-label">⌂ EDUCATION</p>
            <ul className="space-y-3">
              {EDUCATION.map((e) => (
                <li key={e.degree}>
                  <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                    {e.degree}
                  </p>
                  <p className="text-xs flex justify-between gap-3" style={{ color: "var(--text-dim)" }}>
                    <span>{e.org}</span>
                    <span className="pf-mono flex-none">{e.tc}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="pf-info-card">
            <p className="pf-info-label">◎ LANGUAGES</p>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <span key={l.name} className="pf-skill-chip">
                  {l.name} <span style={{ color: "var(--text-dim)" }}>· {l.level}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
