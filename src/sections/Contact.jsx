import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";

export function Contact() {
  return (
    <section id="contact" className="relative z-10 max-w-5xl mx-auto px-6 py-16 pb-24">
      <SectionMark path="contact.sh" label="Contact" />
      <Reveal delay={100}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <p className="max-w-md" style={{ color: "var(--text-dim)" }}>
            Open to roles and collaborations in mobile development, based in
            Phnom Penh, Cambodia. Reach out and I'll get back to you.
          </p>
          <div className="pf-window w-full sm:w-auto sm:min-w-[320px]">
            <div className="pf-window-bar">
              <span className="pf-window-dot" style={{ background: "#ff5f57" }} />
              <span className="pf-window-dot" style={{ background: "#febc2e" }} />
              <span className="pf-window-dot" style={{ background: "#28c840" }} />
              <span className="pf-mono text-xs ml-3" style={{ color: "var(--text-dim)" }}>
                contact.sh
              </span>
            </div>
            <div className="flex flex-col gap-2 pf-mono text-sm px-5 py-5">
              <span style={{ color: "var(--text-dim)" }}>$ cat contact.sh</span>
              <a
                href="mailto:koemheang200@gmail.com"
                className="pf-focus hover:text-white transition-colors"
                style={{ color: "var(--accent)" }}
              >
                --email koemheang200@gmail.com
              </a>
              <a
                href="tel:+85599914497"
                className="pf-focus hover:text-white transition-colors"
                style={{ color: "var(--text)" }}
              >
                --phone +855 99 914 497
              </a>
              <a
                href="https://github.com/macoskoemheang"
                target="_blank"
                rel="noreferrer"
                className="pf-focus hover:text-white transition-colors"
                style={{ color: "var(--text)" }}
              >
                --github github.com/macoskoemheang
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
