export function AngkorBackdrop() {
  return (
    <div className="pf-angkor-backdrop" aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}angkor-wat.jpg`} alt="" />
    </div>
  );
}
