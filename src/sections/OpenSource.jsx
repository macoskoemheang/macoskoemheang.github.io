import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { SectionMark } from "../components/SectionMark";
import { TiltCard } from "../components/TiltCard";
import { MagneticButton } from "../components/MagneticButton";
import { GITHUB_URL, LANG_COLOR, REPOS, REPO_CATEGORIES } from "../data/github";

function RepoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.07 1.05A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.09a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
    </svg>
  );
}

export function OpenSource() {
  const [filter, setFilter] = useState("All");
  const repos = filter === "All" ? REPOS : REPOS.filter((r) => r.category === filter);

  return (
    <section id="github" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
      <SectionMark
        num="05"
        path="github.com/macoskoemheang"
        label="Open source & side projects"
        subtitle="What I build outside work: Android deep-dives, cross-platform starters, and the backends behind them."
      />

      <Reveal delay={60} className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="pf-filter-bar" role="tablist" aria-label="Filter repositories">
          {REPO_CATEGORIES.map((c) => {
            const count = c === "All" ? REPOS.length : REPOS.filter((r) => r.category === c).length;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`pf-focus pf-filter-btn ${filter === c ? "pf-active" : ""}`}
              >
                {c}
                <span className="pf-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
        <MagneticButton href={GITHUB_URL} variant="ghost" className="pf-gh-btn">
          @macoskoemheang ↗
        </MagneticButton>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {repos.map((r, i) => (
          <Reveal key={`${filter}-${r.name}`} delay={i * 70}>
            <TiltCard className="pf-glass rounded-xl p-6 flex flex-col h-full">
              <div className="flex items-start justify-between gap-3 mb-3">
                <a
                  href={`${GITHUB_URL}/${r.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-focus pf-repo-name flex items-center gap-2 min-w-0"
                >
                  <span style={{ color: "var(--text-dim)" }}>
                    <RepoIcon />
                  </span>
                  <span className="pf-display font-semibold text-lg truncate">{r.name}</span>
                </a>
                {r.featured && <span className="pf-featured-badge flex-none">★ PINNED</span>}
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {r.summary}
              </p>

              <ul className="mt-4 space-y-2 flex-1">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed" style={{ color: "var(--text)" }}>
                    <span style={{ color: "var(--accent)" }} aria-hidden="true">
                      ▹
                    </span>
                    <span style={{ opacity: 0.85 }}>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5">
                {r.tags.map((t) => (
                  <span key={t} className="pf-skill-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div
                className="flex items-center justify-between mt-5 pt-4 pf-mono text-[11px]"
                style={{ borderTop: "1px solid var(--line)", color: "var(--text-dim)" }}
              >
                <span className="flex items-center gap-2">
                  <span className="pf-lang-dot" style={{ background: LANG_COLOR[r.lang] || "var(--accent)" }} />
                  {r.lang}
                </span>
                <a
                  href={`${GITHUB_URL}/${r.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-focus pf-repo-link"
                >
                  View code ↗
                </a>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
