import { useRef } from "react";

export function MagneticButton({ href, children, variant = "ghost", className = "" }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`pf-focus pf-btn ${variant === "primary" ? "pf-btn-primary" : "pf-btn-ghost"} px-5 py-3 pf-mono text-xs font-medium rounded-sm inline-block ${className}`}
    >
      {children}
    </a>
  );
}
