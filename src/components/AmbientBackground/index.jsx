// Decorative, CSS-only background glow. Paused for reduced-motion visitors.
export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient-orb ambient-orb-a" />
      <span className="ambient-orb ambient-orb-b" />
      <span className="ambient-grid" />
    </div>
  )
}
