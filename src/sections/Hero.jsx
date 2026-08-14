import { useRef } from "react";
import { MagneticButton } from "../components/MagneticButton";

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
      className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-10"
      style={{ minHeight: 460 }}
    >
      <div ref={glowRef} className="pf-hero-glow" aria-hidden="true" />

      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 items-start">
        <div>
          <h1
            className="pf-hero-item pf-display text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight"
            style={{ animationDelay: "0ms" }}
          >
            I build Android apps
            <br />
            <span className="pf-grad-text">that ship.</span>
          </h1>

          <p
            className="pf-hero-item mt-6 max-w-lg text-base sm:text-lg"
            style={{ color: "var(--text-dim)", animationDelay: "140ms" }}
          >
            I'm Koemheang Am — a senior Android developer with over five
            years shipping Kotlin and Flutter apps in fintech and banking.
            Currently building Wing Bank's Loan Origination System from the
            ground up.
          </p>

          <div className="pf-hero-item mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "280ms" }}>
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
        </div>

        <div className="pf-hero-item" style={{ animationDelay: "180ms" }}>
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
                <span style={{ color: "var(--accent-warm)" }}>"Senior Android Developer"</span>
              </p>
              <p className="pl-4">
                <span style={{ color: "var(--accent-2)" }}>val</span> company ={" "}
                <span style={{ color: "var(--accent-warm)" }}>"Wing Bank (Cambodia)"</span>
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
    </section>
  );
}
