import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "about.md" },
  { id: "experience", label: "experience.log" },
  { id: "work", label: "work/" },
  { id: "github", label: "github/" },
  { id: "contact", label: "contact.sh" },
];

export function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <header className={`pf-header max-w-5xl mx-auto px-4 sm:px-6 pt-6 ${scrolled ? "pf-scrolled" : ""}`}>
      <div className="pf-window">
        <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2.5">
          <a href="#" className="pf-focus flex items-center gap-2.5 flex-none">
            <span className="pf-logo-mark">KA</span>
            <span className="pf-display font-semibold tracking-tight text-sm hidden sm:inline">
              Koemheang <span style={{ color: "var(--text-dim)" }}>Am</span>
            </span>
          </a>
          <nav className="flex gap-0.5 sm:gap-1 pf-mono text-[11px] sm:text-xs overflow-x-auto">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`pf-focus pf-nav-link ${active === l.id ? "pf-active" : ""}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:koemheang200@gmail.com"
            className="pf-focus pf-btn pf-btn-primary hidden md:inline-block px-3.5 py-2 pf-mono text-[11px] font-medium rounded-md flex-none"
          >
            HIRE ME
          </a>
        </div>
      </div>
    </header>
  );
}
