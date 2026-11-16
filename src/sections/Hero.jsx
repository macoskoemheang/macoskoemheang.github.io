import { useRef } from "react";
import { MagneticButton } from "../components/MagneticButton";

const STATS = [
  { value: "5+", label: "Years in mobile" },
  { value: "5", label: "Loan products in LOS" },
  { value: "4", label: "Companies shipped for" },
];

export function Hero() {
  const glowRef = useRef(null);

  const onMove = (e) => {
    const el = glowRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--gy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      onMouseMove={onMove}
      className="relative z-10 max-w-5xl mx-auto px-6 pt-16 sm:pt-20 pb-14"
      style={{ minHeight: 520 }}
    >
      <div ref={glowRef} className="pf-hero-glow" aria-hidden="true" />

      <div className="relative grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div>
          <a
            href="#experience"
            className="pf-hero-item pf-focus pf-eyebrow pf-mono text-[11px] mb-7"
            style={{ animationDelay: "0ms" }}
          >
            <span className="pf-eyebrow-badge">NOW</span>
            Building LOS at Wing Bank →
          </a>

          <h1
            className="pf-hero-item pf-display text-5xl sm:text-6xl lg:text-[4.2rem] font-bold leading-[1.02] tracking-tight"
            style={{ animationDelay: "80ms" }}
          >
            I build mobile
            <br />
            apps <span className="pf-grad-text">that ship.</span>
          </h1>

          <p
            className="pf-hero-item mt-6 max-w-lg text-base sm:text-lg leading-relaxed"
            style={{ color: "var(--text-dim)", animationDelay: "160ms" }}
          >
            I'm <span style={{ color: "var(--text)" }}>Koemheang Am</span> — a senior mobile developer with
            over five years shipping <span style={{ color: "var(--text)" }}>Kotlin</span> and{" "}
            <span style={{ color: "var(--text)" }}>Flutter</span> apps in fintech and banking. Currently
            building Wing Bank's Loan Origination System from scratch, end-to-end.
          </p>

          <div className="pf-hero-item mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "260ms" }}>
            <MagneticButton href="#work" variant="primary">
              VIEW WORK →
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              GET IN TOUCH
            </MagneticButton>
            <span className="pf-status-pill pf-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
              <span className="pf-tally" />
              OPEN TO WORK
            </span>
          </div>

          <div className="pf-hero-item mt-10 grid grid-cols-3 gap-3 max-w-lg" style={{ animationDelay: "360ms" }}>
            {STATS.map((s) => (
              <div key={s.label} className="pf-stat">
                <p className="pf-stat-value">{s.value}</p>
                <p className="pf-mono text-[10.5px] mt-2 leading-snug" style={{ color: "var(--text-dim)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pf-hero-item" style={{ animationDelay: "220ms" }}>
          <div className="pf-float">
            <div className="pf-glow-border">
              <div className="pf-window">
                <div className="pf-window-bar">
                  <span className="pf-window-dot" style={{ background: "#ff5f57" }} />
                  <span className="pf-window-dot" style={{ background: "#febc2e" }} />
                  <span className="pf-window-dot" style={{ background: "#28c840" }} />
                  <span className="pf-mono text-xs ml-3" style={{ color: "var(--text-dim)" }}>
                    Engineer.kt
                  </span>
                </div>
                <div className="pf-mono text-[13px] leading-relaxed px-5 py-5" style={{ color: "var(--text)" }}>
                  <p>
                    <span style={{ color: "var(--accent-2)" }}>class</span> Engineer {"{"}
                  </p>
                  <p className="pl-4">
                    <span style={{ color: "var(--accent-2)" }}>val</span> name ={" "}
                    <span style={{ color: "var(--accent-warm)" }}>"Koemheang Am"</span>
                  </p>
                  <p className="pl-4">
                    <span style={{ color: "var(--accent-2)" }}>val</span> role ={" "}
                    <span style={{ color: "var(--accent-warm)" }}>"Senior Mobile Developer"</span>
                  </p>
                  <p className="pl-4">
                    <span style={{ color: "var(--accent-2)" }}>val</span> company ={" "}
                    <span style={{ color: "var(--accent-warm)" }}>"Wing Bank Co., Ltd."</span>
                  </p>
                  <p className="pl-4">
                    <span style={{ color: "var(--accent-2)" }}>val</span> building ={" "}
                    <span style={{ color: "var(--accent-warm)" }}>"Loan Origination System"</span>
                  </p>
                  <p className="pl-4">
                    <span style={{ color: "var(--accent-2)" }}>val</span> stack = listOf(
                  </p>
                  <p className="pl-8">
                    <span style={{ color: "var(--accent-warm)" }}>"Kotlin"</span>,{" "}
                    <span style={{ color: "var(--accent-warm)" }}>"Jetpack Compose"</span>,
                  </p>
                  <p className="pl-8">
                    <span style={{ color: "var(--accent-warm)" }}>"Flutter"</span>,{" "}
                    <span style={{ color: "var(--accent-warm)" }}>"REST APIs"</span>
                  </p>
                  <p className="pl-4">)</p>
                  <p>
                    {"}"}
                    <span className="pf-cursor" aria-hidden="true" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
