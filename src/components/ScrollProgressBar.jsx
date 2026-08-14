export function ScrollProgressBar({ progress }) {
  return (
    <div className="pf-progress-wrap">
      <div className="pf-progress-fill" style={{ width: `${progress}%` }} />
      <div className="pf-progress-head" style={{ left: `${progress}%` }} />
    </div>
  );
}
