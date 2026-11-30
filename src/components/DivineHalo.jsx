/**
 * Refined antique-gold & warm-white Prabhamandala (divine aura) positioned
 * strictly behind Dada's portrait so his face remains 100% crisp and unclouded.
 */
export default function DivineHalo({ scene, layout }) {
  const active = scene >= 4
  const awakening = scene >= 2

  return (
    <div
      className={`divine-halo ${awakening ? 'is-awakening' : ''} ${active ? 'is-complete' : ''}`}
      style={{
        left: `${layout.cx}px`,
        top: `${layout.cy}px`,
        width: `${layout.haloSize}px`,
        height: `${layout.haloSize}px`
      }}
      aria-hidden="true"
    >
      <div className="halo-glow" />
      <div className="halo-rays-ring" />
      <svg viewBox="0 0 400 400" className="halo-mandala-svg">
        <defs>
          <radialGradient id="haloGoldRing" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="rgba(255, 241, 200, 0)" />
            <stop offset="78%" stopColor="rgba(235, 185, 86, 0.36)" />
            <stop offset="92%" stopColor="rgba(255, 232, 168, 0.14)" />
            <stop offset="100%" stopColor="rgba(235, 185, 86, 0)" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="186" fill="url(#haloGoldRing)" />
        <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(243, 204, 118, 0.42)" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="154" fill="none" stroke="rgba(218, 152, 62, 0.35)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="136" fill="none" stroke="rgba(248, 217, 142, 0.28)" strokeWidth="1" />
        {/* Delicate lotus petal tips around perimeter */}
        {Array.from({ length: 24 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 15} 200 200)`}>
            <path d="M196,34 L200,18 L204,34 Z" fill="rgba(246, 204, 114, 0.38)" />
          </g>
        ))}
      </svg>
    </div>
  )
}
