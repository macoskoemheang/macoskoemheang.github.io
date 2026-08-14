export function Header() {
  return (
    <header className="relative z-10 max-w-5xl mx-auto px-6 pt-8">
      <div className="pf-window">
        <div className="pf-window-bar">
          <span className="pf-window-dot" style={{ background: "#ff5f57" }} />
          <span className="pf-window-dot" style={{ background: "#febc2e" }} />
          <span className="pf-window-dot" style={{ background: "#28c840" }} />
          <span className="pf-mono text-xs ml-3" style={{ color: "var(--text-dim)" }}>
            ~/koemheang-am
          </span>
        </div>
        <div className="flex items-center justify-between px-4 sm:px-5 py-3">
          <span className="pf-display font-semibold tracking-tight text-sm">
            Koemheang <span style={{ color: "var(--text-dim)" }}>Am</span>
          </span>
          <nav className="hidden sm:flex gap-5 pf-mono text-xs" style={{ color: "var(--text-dim)" }}>
            <a href="#work" className="pf-focus hover:text-white transition-colors">
              work/
            </a>
            <a href="#about" className="pf-focus hover:text-white transition-colors">
              about.md
            </a>
            <a href="#experience" className="pf-focus hover:text-white transition-colors">
              experience.log
            </a>
            <a href="#contact" className="pf-focus hover:text-white transition-colors">
              contact.sh
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
