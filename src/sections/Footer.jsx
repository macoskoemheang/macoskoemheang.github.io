export function Footer({ timecode }) {
  return (
    <footer
      className="relative z-10 max-w-5xl mx-auto px-6 pb-10 flex flex-wrap items-center justify-between gap-3 pf-mono text-[11px]"
      style={{ color: "var(--text-dim)" }}
    >
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="pf-tally" style={{ width: 6, height: 6 }} />
          main
        </span>
        <span>UTF-8</span>
        <span>Kotlin</span>
      </div>
      <div className="flex items-center gap-4">
        <span>Phnom Penh {timecode}</span>
        <span>© {new Date().getFullYear()} Koemheang Am</span>
      </div>
    </footer>
  );
}
