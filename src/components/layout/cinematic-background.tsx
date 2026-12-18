export function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="cinematic-background pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="cinematic-glow-primary" />
      <div className="cinematic-glow-secondary" />
      <div className="cinematic-grid" />
      <div className="cinematic-fade" />
    </div>
  );
}