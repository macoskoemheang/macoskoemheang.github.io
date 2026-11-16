import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { MagneticButton } from "../components/MagneticButton";

const CONTACTS = [
  {
    label: "Email",
    value: "koemheang200@gmail.com",
    href: "mailto:koemheang200@gmail.com",
    icon: (
      <path d="M4 6h16v12H4z M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    ),
  },
  {
    label: "Phone",
    value: "+855 99 914 497",
    href: "tel:+85599914497",
    icon: (
      <path
        d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L16 13l4 1.5v3A2 2 0 0 1 18 19.5 15.5 15.5 0 0 1 4.5 6 2 2 0 0 1 6.5 4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "GitHub",
    value: "github.com/macoskoemheang",
    href: "https://github.com/macoskoemheang",
    external: true,
    icon: (
      <path
        d="M12 3a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.44v-1.7c-2.5.55-3.03-1.06-3.03-1.06-.41-1.04-1-1.32-1-1.32-.82-.56.06-.55.06-.55.9.07 1.38.93 1.38.93.8 1.38 2.11.98 2.62.75.08-.58.32-.98.57-1.2-2-.23-4.1-1-4.1-4.45 0-.98.35-1.79.93-2.42-.1-.23-.4-1.15.08-2.39 0 0 .76-.24 2.48.92a8.6 8.6 0 0 1 4.52 0c1.72-1.16 2.48-.92 2.48-.92.49 1.24.18 2.16.09 2.39.58.63.92 1.44.92 2.42 0 3.46-2.1 4.22-4.11 4.44.32.28.61.83.61 1.67v2.48c0 .24.16.52.62.43A9 9 0 0 0 12 3z"
        fill="currentColor"
      />
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative z-10 max-w-5xl mx-auto px-6 py-16 pb-24">
      <SectionMark num="06" path="contact.sh" label="Contact" />
      <Reveal delay={100}>
        <div className="pf-glow-border">
          <div className="pf-window">
            <div className="pf-window-bar">
              <span className="pf-window-dot" style={{ background: "#ff5f57" }} />
              <span className="pf-window-dot" style={{ background: "#febc2e" }} />
              <span className="pf-window-dot" style={{ background: "#28c840" }} />
              <span className="pf-mono text-xs ml-3" style={{ color: "var(--text-dim)" }}>
                $ ./contact.sh --hire
              </span>
            </div>
            <div className="grid md:grid-cols-[1.1fr_1fr] gap-8 p-6 sm:p-10">
              <div>
                <h3 className="pf-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
                  Let's build something
                  <br />
                  <span className="pf-grad-text">that ships.</span>
                </h3>
                <p className="mt-4 max-w-md" style={{ color: "var(--text-dim)" }}>
                  Open to roles and collaborations in mobile development, based in Phnom Penh, Cambodia.
                  Reach out and I'll get back to you.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <MagneticButton href="mailto:koemheang200@gmail.com" variant="primary">
                    SAY HELLO →
                  </MagneticButton>
                  <span className="pf-status-pill pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
                    <span className="pf-tally" />
                    OPEN TO WORK
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {CONTACTS.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noreferrer" : undefined}
                    className="pf-focus pf-contact-card"
                  >
                    <span className="pf-icon-box flex-none">
                      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        {c.icon}
                      </svg>
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="pf-mono text-[10.5px] block" style={{ color: "var(--text-dim)" }}>
                        --{c.label.toLowerCase()}
                      </span>
                      <span className="text-sm block truncate" style={{ color: "var(--text)" }}>
                        {c.value}
                      </span>
                    </span>
                    <span className="pf-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
