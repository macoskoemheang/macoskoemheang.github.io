import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { EDUCATION, LANGUAGES } from "../data/education";

export function About() {
  return (
    <section id="about" className="relative z-10 max-w-5xl mx-auto px-6 py-10">
      <SectionMark path="about.md" label="About" />
      <div className="grid sm:grid-cols-3 gap-10">
        <Reveal delay={80} className="sm:col-span-2">
          <p className="text-base leading-relaxed" style={{ color: "var(--text-dim)" }}>
            I'm a mobile applications developer with over five years of
            experience across Android and Flutter, working in Kotlin and Dart.
            I'm back at Wing Bank as a Senior Android Developer, building the
            LOS (Loan Origination System) application from the ground up in
            Jetpack Compose — covering Car, Moto, Secured, Consumer, and BNPL
            loan products. Earlier roles took me through live-streaming SDKs
            at Loma Technology, voice/video calling at Dr TECH, an earlier
            stint on Wing Bank's Flutter banking app, and a social platform at
            IG Group Technology. I care about delivering on time without
            cutting corners on quality, and I'm comfortable leading a small
            team through code review and REST API integration work.
          </p>
        </Reveal>
        <Reveal delay={180} className="flex flex-col gap-4">
          <div className="pf-glass pf-chip px-4 py-3 rounded-md h-fit">
            <p className="mb-2" style={{ color: "var(--text)" }}>
              ROLE
            </p>
            <p>Senior Android Developer</p>
            <p>Android · Flutter</p>
          </div>
          <div className="pf-glass pf-chip px-4 py-3 rounded-md h-fit">
            <p className="mb-2" style={{ color: "var(--text)" }}>
              EDUCATION
            </p>
            {EDUCATION.map((e) => (
              <p key={e.degree} className="leading-relaxed">
                {e.degree} — <span style={{ color: "var(--text-dim)" }}>{e.org}</span>
              </p>
            ))}
          </div>
          <div className="pf-glass pf-chip px-4 py-3 rounded-md h-fit">
            <p className="mb-2" style={{ color: "var(--text)" }}>
              LANGUAGES
            </p>
            {LANGUAGES.map((l) => (
              <p key={l.name}>
                {l.name} <span style={{ color: "var(--text-dim)" }}>— {l.level}</span>
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
