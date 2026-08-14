import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const LINES = [
  { text: "$ whoami", tone: "prompt" },
  { text: "koemheang-am — senior android developer", tone: "output" },
  { text: "$ ./boot-portfolio.sh", tone: "prompt" },
  { text: "compiling Engineer.kt... done", tone: "output" },
  { text: "✓ ready", tone: "success" },
];

const TONE_COLOR = {
  prompt: "var(--accent-2)",
  output: "var(--text-dim)",
  success: "var(--accent)",
};

const CHAR_MS = 26;
const LINE_GAP_MS = 160;

export function IntroBoot() {
  const reducedMotion = usePrefersReducedMotion();
  const alreadySeen = sessionStorage.getItem("pf-intro-seen") === "1";
  const [phase, setPhase] = useState(reducedMotion || alreadySeen ? "done" : "typing");

  const timings = useMemo(() => {
    let cursor = 0;
    return LINES.map(({ text, tone }) => {
      const delay = cursor;
      const duration = text.length * CHAR_MS;
      cursor += duration + LINE_GAP_MS;
      return { text, tone, delay, duration };
    });
  }, []);

  const totalMs = timings.length ? timings[timings.length - 1].delay + timings[timings.length - 1].duration : 0;

  useEffect(() => {
    if (phase !== "typing") return;
    document.body.style.overflow = "hidden";
    const id = setTimeout(() => setPhase("exiting"), totalMs + 450);
    return () => clearTimeout(id);
  }, [phase, totalMs]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const id = setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem("pf-intro-seen", "1");
      document.body.style.overflow = "";
    }, 650);
    return () => clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`pf-intro ${phase === "exiting" ? "pf-intro-exit" : ""}`} aria-hidden="true">
      <div className="pf-mono text-sm sm:text-base">
        {timings.map(({ text, tone, delay, duration }) => (
          <div
            key={text}
            className="pf-intro-line"
            style={{ width: `${text.length + 1}ch`, color: TONE_COLOR[tone] }}
          >
            <span
              className="pf-intro-line-inner"
              style={{
                animation: `pf-type ${duration}ms steps(${text.length}) forwards`,
                animationDelay: `${delay}ms`,
              }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
