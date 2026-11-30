/**
 * Subtle golden sanctum rim frame rendered behind/around the final Darshan
 * without ever veiling or blurring Dada's authentic portrait rendered by ParticleCanvas.
 */
export default function FinalFace({ visible, layout }) {
  if (!visible) return null

  return (
    <div
      className="final-darshan-aura"
      style={{
        left: `${layout.cx}px`,
        top: `${layout.cy}px`,
        width: `${Math.round(layout.pw * 1.08)}px`,
        height: `${Math.round(layout.ph * 0.96)}px`
      }}
      aria-hidden="true"
    />
  )
}
