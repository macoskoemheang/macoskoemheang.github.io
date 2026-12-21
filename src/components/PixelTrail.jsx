import { useEffect, useRef } from "react";

/**
 * Pixel cursor trail, ported from pixel-trail-demo.html.
 * A fixed, full-viewport canvas that lights up grid squares under the
 * pointer; each square fades in, holds, then shrinks away. It never
 * blocks clicks and is off for users who prefer reduced motion.
 */
const DEFAULTS = {
  cell: 12, // grid square, in CSS px
  fadeIn: 50, // ms to reach full opacity
  hold: 170, // ms at full size
  shrink: 130, // ms to shrink to nothing
  grid: true, // draw faint grid lines
  gridColor: "rgba(234, 242, 245, 0.035)",
  colors: ["#8fb0e6", "#b4cdef", "#a6d58a", "#78b043", "#467a2c", "#b39ae0", "#b8752a"],
};

export function PixelTrail(options) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const o = { ...DEFAULTS, ...options };
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const cells = new Map(); // "col,row" -> { col, row, color, born }
    const life = o.fadeIn + o.hold + o.shrink;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = null;
    let raf = 0;
    let w = 0;
    let h = 0;

    function draw(now) {
      ctx.clearRect(0, 0, w, h);
      if (o.grid) {
        ctx.fillStyle = o.gridColor;
        for (let x = 0; x <= w; x += o.cell) ctx.fillRect(x, 0, 1, h);
        for (let y = 0; y <= h; y += o.cell) ctx.fillRect(0, y, w, 1);
      }
      for (const [key, c] of cells) {
        const t = now - c.born;
        if (t >= life) {
          cells.delete(key);
          continue;
        }
        const out = Math.max(0, (t - o.fadeIn - o.hold) / o.shrink);
        const size = o.cell * (1 - out * 0.75);
        const inset = (o.cell - size) / 2;
        ctx.globalAlpha = Math.min(1, Math.max(0, t / o.fadeIn)) * (1 - out * out);
        ctx.fillStyle = c.color;
        ctx.fillRect(c.col * o.cell + inset, c.row * o.cell + inset, size, size);
      }
      ctx.globalAlpha = 1;
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    // Runs only while squares are visible.
    function frame() {
      draw(performance.now());
      raf = cells.size ? requestAnimationFrame(frame) : 0;
    }

    function light(col, row) {
      const key = col + "," + row;
      const now = performance.now();
      const old = cells.get(key);
      if (old) {
        old.born = Math.max(old.born, now - o.fadeIn);
        return;
      }
      const color = o.colors[(Math.random() * o.colors.length) | 0];
      cells.set(key, { col, row, color, born: now });
    }

    // Fills the squares between two points, so a fast flick still
    // leaves a connected line.
    function moveTo(x, y) {
      if (reduced.matches) return;
      const col = Math.floor(x / o.cell);
      const row = Math.floor(y / o.cell);
      if (last && last.col === col && last.row === row) return;
      const from = last || { col, row };
      const n = Math.max(Math.abs(col - from.col), Math.abs(row - from.row), 1);
      for (let i = 1; i <= n; i++) {
        light(
          Math.round(from.col + ((col - from.col) * i) / n),
          Math.round(from.row + ((row - from.row) * i) / n)
        );
      }
      last = { col, row };
      if (!raf) raf = requestAnimationFrame(frame);
    }

    const leave = () => {
      last = null;
    };
    const onMove = (e) => moveTo(e.clientX, e.clientY);
    const onOut = (e) => {
      if (!e.relatedTarget) leave(); // pointer left the window
    };
    const onUp = (e) => {
      if (e.pointerType !== "mouse") leave();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", leave);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", leave);
    document.addEventListener("pointerout", onOut);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", leave);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", leave);
      document.removeEventListener("pointerout", onOut);
    };
    // Options are read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 45,
      }}
    />
  );
}
