export function GrainOverlay() {
  return (
    <>
      <svg className="pf-grain" width="100%" height="100%">
        <filter id="pfNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pfNoise)" />
      </svg>
      <div className="pf-scanline" />
    </>
  );
}
