import { useMemo } from 'react'

/**
 * Intricate carved sandstone pillar (Stambha) SVG with lotus capital,
 * floral carving bands, fluted shaft, and warm sanctum rim lighting.
 */
function CarvedPillar({ side }) {
  const isLeft = side === 'left'
  const gradId = `pillarStone-${side}`
  const goldId = `pillarGold-${side}`

  return (
    <div className={`temple-pillar temple-pillar-${side}`} aria-hidden="true">
      <svg viewBox="0 0 120 560" preserveAspectRatio="none" className="pillar-svg">
        <defs>
          <linearGradient id={gradId} x1={isLeft ? '0%' : '100%'} y1="0%" x2={isLeft ? '100%' : '0%'} y2="0%">
            <stop offset="0%" stopColor="#9c6c41" />
            <stop offset="28%" stopColor="#cfa778" />
            <stop offset="56%" stopColor="#eed5ad" />
            <stop offset="84%" stopColor="#d4ab78" />
            <stop offset="100%" stopColor="#f9e3b5" />
          </linearGradient>
          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9b6928" />
            <stop offset="50%" stopColor="#f2cf7e" />
            <stop offset="100%" stopColor="#a7722d" />
          </linearGradient>
        </defs>

        {/* Bracket Capital */}
        <path d="M4,18 L116,18 L108,42 L12,42 Z" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.5" />
        <rect x="10" y="42" width="100" height="14" rx="2" fill={`url(#${goldId})`} opacity="0.88" />
        <path d="M16,56 Q60,72 104,56 L96,78 L24,78 Z" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.3" />

        {/* Lotus Petals under Capital */}
        {[24, 38, 52, 66, 80, 94].map((x) => (
          <path
            key={x}
            d={`M${x - 6},58 Q${x},72 ${x + 6},58`}
            fill="#f7e5be"
            stroke="#9b6a38"
            strokeWidth="1"
            opacity="0.85"
          />
        ))}

        {/* Upper Carved Collar */}
        <rect x="22" y="78" width="76" height="22" rx="3" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.2" />
        <circle cx="40" cy="89" r="4.5" fill={`url(#${goldId})`} />
        <circle cx="60" cy="89" r="5.5" fill={`url(#${goldId})`} />
        <circle cx="80" cy="89" r="4.5" fill={`url(#${goldId})`} />

        {/* Fluted Octagonal Sandstone Shaft */}
        <rect x="26" y="100" width="68" height="360" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.4" />
        {[36, 48, 60, 72, 84].map((x) => (
          <line key={x} x1={x} y1="104" x2={x} y2="456" stroke="#8f5d32" strokeWidth="1.1" opacity="0.34" />
        ))}

        {/* Central Ornamental Stone Medallion Band */}
        <rect x="20" y="254" width="80" height="44" rx="4" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.3" />
        <rect x="23" y="258" width="74" height="5" fill={`url(#${goldId})`} opacity="0.85" />
        <rect x="23" y="289" width="74" height="5" fill={`url(#${goldId})`} opacity="0.85" />
        {[35, 60, 85].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="276" r="8" fill="#f7e2b3" stroke="#8e5a2b" strokeWidth="1.1" />
            <circle cx={cx} cy="276" r="3" fill="#b84220" opacity="0.85" />
          </g>
        ))}

        {/* Arched Niche Motifs */}
        <path d="M36,195 L36,140 Q60,118 84,140 L84,195 Z" fill="rgba(122,68,31,0.16)" stroke="#9a6839" strokeWidth="1.2" />
        <path d="M36,415 L36,355 Q60,333 84,355 L84,415 Z" fill="rgba(122,68,31,0.16)" stroke="#9a6839" strokeWidth="1.2" />

        {/* Kumbha Sculpted Base */}
        <path d="M20,460 L100,460 L108,484 L12,484 Z" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.3" />
        <rect x="14" y="484" width="92" height="12" rx="3" fill={`url(#${goldId})`} opacity="0.82" />
        <path d="M10,496 L110,496 L116,542 L4,542 Z" fill={`url(#${gradId})`} stroke="#7f522d" strokeWidth="1.5" />
        <rect x="0" y="542" width="120" height="18" rx="2" fill="#8b5a32" />
      </svg>
    </div>
  )
}

/**
 * Suspended antique brass temple bell (Ghanta) with chain and gentle sway.
 */
function HangingBell({ side }) {
  return (
    <div className={`temple-bell temple-bell-${side}`} aria-hidden="true">
      <svg viewBox="0 0 64 150" className="bell-svg">
        <defs>
          <linearGradient id={`brass-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#85561e" />
            <stop offset="38%" stopColor="#f2cf7e" />
            <stop offset="68%" stopColor="#c78e38" />
            <stop offset="100%" stopColor="#754a18" />
          </linearGradient>
        </defs>
        {/* Suspension Chain */}
        <line x1="32" y1="0" x2="32" y2="54" stroke="#8a5c24" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="32" cy="58" r="5" fill={`url(#brass-${side})`} stroke="#6e4517" strokeWidth="1.2" />
        {/* Bell Dome */}
        <path
          d="M32,62 C20,62 16,78 14,96 C12,108 6,116 6,120 L58,120 C58,116 52,108 50,96 C48,78 44,62 32,62 Z"
          fill={`url(#brass-${side})`}
          stroke="#6b4315"
          strokeWidth="1.4"
        />
        {/* Decorative Bands */}
        <path d="M15,96 Q32,101 49,96" fill="none" stroke="#6b4315" strokeWidth="1.3" opacity="0.7" />
        <path d="M9,115 Q32,120 55,115" fill="none" stroke="#fff0c1" strokeWidth="1.2" opacity="0.65" />
        {/* Clapper */}
        <circle cx="32" cy="124" r="5" fill="#9a6423" stroke="#5b360e" strokeWidth="1.2" />
      </svg>
    </div>
  )
}

/**
 * Traditional brass oil Diya with flickering golden-saffron flame.
 */
function SanctumDiya({ side, lit }) {
  return (
    <div className={`sanctum-diya sanctum-diya-${side} ${lit ? 'is-lit' : ''}`} aria-hidden="true">
      <div className="diya-aura" />
      <svg viewBox="0 0 80 64" className="diya-svg">
        <defs>
          <linearGradient id={`diyaBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#85541d" />
            <stop offset="42%" stopColor="#f4d182" />
            <stop offset="100%" stopColor="#7c4d19" />
          </linearGradient>
        </defs>
        {/* Flame */}
        <g className="diya-flame-group">
          <path d="M40,4 C46,14 48,22 40,28 C32,22 34,14 40,4 Z" fill="#ff8f1f" opacity="0.92" />
          <path d="M40,9 C44,16 44,22 40,26 C36,22 36,16 40,9 Z" fill="#fff3b0" />
        </g>
        {/* Oil & Brass Bowl */}
        <ellipse cx="40" cy="34" rx="22" ry="5.5" fill="#c96e1c" />
        <path d="M14,34 C16,49 28,53 40,53 C52,53 64,49 66,34 Z" fill={`url(#diyaBrass-${side})`} stroke="#6e4316" strokeWidth="1.2" />
        <path d="M31,53 L26,60 L54,60 L49,53 Z" fill={`url(#diyaBrass-${side})`} stroke="#6e4316" strokeWidth="1.1" />
      </svg>
    </div>
  )
}

/**
 * Traditional Gujarati Toran garland with mango leaves, marigold blooms, and gold bells.
 */
function ToranGarland() {
  const loops = useMemo(() => [0, 1, 2, 3], [])
  return (
    <svg viewBox="0 0 520 104" className="toran-svg" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs>
        <radialGradient id="marigold" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffd36b" />
          <stop offset="65%" stopColor="#e67e1c" />
          <stop offset="100%" stopColor="#b54416" />
        </radialGradient>
        <linearGradient id="mangoLeaf" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4c7a34" />
          <stop offset="100%" stopColor="#284c1b" />
        </linearGradient>
      </defs>

      {/* Curved Embroidered Arch Band tucked neatly inside the sandstone arch */}
      <path d="M20,38 Q260,2 500,38" fill="none" stroke="#9c2c1b" strokeWidth="10" strokeLinecap="round" />
      <path d="M20,38 Q260,2 500,38" fill="none" stroke="#f2cc74" strokeWidth="1.6" strokeDasharray="3 18" strokeLinecap="round" />

      {/* Scalloped Marigold Swags & Mango Leaves */}
      {loops.map((i) => {
        const x0 = 28 + i * 116
        const xMid = x0 + 58
        const x1 = x0 + 116
        const archY = (x) => {
          const t = (x - 260) / 240
          return 18 + t * t * 20
        }
        const y0 = archY(x0)
        const y1 = archY(x1)
        const yMid = archY(xMid)
        return (
          <g key={i}>
            {[-26, -13, 0, 13, 26].map((dx) => (
              <path
                key={dx}
                d={`M${xMid + dx},${yMid + 4} Q${xMid + dx - 4.5},${yMid + 20} ${xMid + dx},${yMid + 31} Q${xMid + dx + 4.5},${yMid + 20} ${xMid + dx},${yMid + 4} Z`}
                fill="url(#mangoLeaf)"
                stroke="#1d3913"
                strokeWidth="0.7"
              />
            ))}
            <path d={`M${x0},${y0 + 3} Q${xMid},${yMid + 46} ${x1},${y1 + 3}`} fill="none" stroke="#c7521a" strokeWidth="7" strokeLinecap="round" />
            {[0.16, 0.34, 0.5, 0.66, 0.84].map((t, k) => {
              const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xMid + t * t * x1
              const by = (1 - t) * (1 - t) * (y0 + 3) + 2 * (1 - t) * t * (yMid + 46) + t * t * (y1 + 3)
              return <circle key={k} cx={bx} cy={by} r={k === 2 ? 7.2 : 5.6} fill="url(#marigold)" stroke="#9e3512" strokeWidth="0.8" />
            })}
            <line x1={xMid} y1={yMid + 26} x2={xMid} y2={yMid + 49} stroke="#d8a547" strokeWidth="1.5" />
            <circle cx={xMid} cy={yMid + 52} r="4.6" fill="#b82c1a" stroke="#f0c96e" strokeWidth="1.1" />
            <circle cx={xMid} cy={yMid + 59} r="2.2" fill="#f0c96e" />
          </g>
        )
      })}
    </svg>
  )
}

export default function TempleEnvironment({ scene, layout }) {
  const illuminated = scene >= 4
  const awakening = scene >= 2

  const stageStyle = {
    '--cx': `${layout.cx}px`,
    '--cy': `${layout.cy}px`,
    '--pw': `${layout.pw}px`,
    '--ph': `${layout.ph}px`,
    '--pedestal-y': `${layout.pedestalY}px`,
    '--arch-w': `${layout.archWidth}px`,
    '--arch-top': `${layout.archTop}px`
  }

  return (
    <div
      className={`temple-environment ${awakening ? 'is-awakening' : ''} ${illuminated ? 'is-illuminated' : ''}`}
      style={stageStyle}
      aria-hidden="true"
    >
      {/* Warm Ivory Courtyard Atmosphere & Volumetric Sunbeams */}
      <div className="temple-backdrop" />
      <div className="volumetric-rays">
        <span className="ray ray-1" />
        <span className="ray ray-2" />
        <span className="ray ray-3" />
      </div>

      {/* Subtle Carved Mandala Stone Backdrop */}
      <div className="stone-mandala" />

      {/* Upper Gujarati Temple Shikhara Crest & Fluttering Saffron Dhwaja Flags */}
      <div className="shikhara-crest">
        <svg viewBox="0 0 360 110" className="shikhara-svg">
          <defs>
            <linearGradient id="sandstoneTier" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f6e3bc" />
              <stop offset="100%" stopColor="#be8f5c" />
            </linearGradient>
            <linearGradient id="kalashGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#996722" />
              <stop offset="45%" stopColor="#fae094" />
              <stop offset="100%" stopColor="#8d5b1d" />
            </linearGradient>
          </defs>

          {/* Fluttering Saffron Dhwaja Flags */}
          <g className="dhwaja-flag dhwaja-main">
            <line x1="180" y1="4" x2="180" y2="36" stroke="#a66f24" strokeWidth="2.5" />
            <path d="M181,6 Q204,10 228,15 Q204,19 181,22 Z" fill="#d95814" stroke="#f4c76b" strokeWidth="0.9" />
          </g>
          <g className="dhwaja-flag dhwaja-left">
            <line x1="92" y1="44" x2="92" y2="72" stroke="#a66f24" strokeWidth="2" />
            <path d="M93,45 Q110,49 124,53 Q110,56 93,59 Z" fill="#c9391b" stroke="#f0c46c" strokeWidth="0.8" />
          </g>
          <g className="dhwaja-flag dhwaja-right">
            <line x1="268" y1="44" x2="268" y2="72" stroke="#a66f24" strokeWidth="2" />
            <path d="M267,45 Q250,49 236,53 Q250,56 267,59 Z" fill="#c9391b" stroke="#f0c46c" strokeWidth="0.8" />
          </g>

          {/* Golden Kalash Finial */}
          <circle cx="180" cy="38" r="7" fill="url(#kalashGold)" stroke="#7c4f18" strokeWidth="1" />
          <ellipse cx="180" cy="48" rx="11" ry="6" fill="url(#kalashGold)" stroke="#7c4f18" strokeWidth="1" />

          {/* Stepped Gujarati Temple Shikhara Tiers */}
          <path d="M135,66 L180,50 L225,66 Z" fill="url(#sandstoneTier)" stroke="#8c5b2f" strokeWidth="1.2" />
          <path d="M95,84 L180,60 L265,84 Z" fill="url(#sandstoneTier)" stroke="#8c5b2f" strokeWidth="1.2" />
          <path d="M40,104 L180,74 L320,104 Z" fill="url(#sandstoneTier)" stroke="#8c5b2f" strokeWidth="1.3" />
          <rect x="26" y="102" width="308" height="8" rx="2" fill="url(#kalashGold)" opacity="0.85" />
        </svg>
      </div>

      {/* Central Mandap Archway & Recessed Candlelit Garbhagriha Sanctum */}
      <div className="mandap-arch-wrap">
        {/* Warm Candlelit Inner Sanctum Niche behind Dada (never black-dominated; rich bronze-sandstone) */}
        <div className="garbhagriha-recess" />

        {/* Carved Sandstone Cusped Arch (Mahirab) */}
        <svg viewBox="0 0 760 660" preserveAspectRatio="none" className="arch-svg">
          <defs>
            <linearGradient id="archStone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f2ddb4" />
              <stop offset="50%" stopColor="#d2a874" />
              <stop offset="100%" stopColor="#a77848" />
            </linearGradient>
            <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a16d25" />
              <stop offset="50%" stopColor="#f6d88a" />
              <stop offset="100%" stopColor="#9c6822" />
            </linearGradient>
          </defs>

          {/* Outer Carved Stone Frame */}
          <path
            d="M42,650 L42,270 C42,102 195,24 380,24 C565,24 718,102 718,270 L718,650"
            fill="none"
            stroke="url(#archStone)"
            strokeWidth="26"
          />
          <path
            d="M42,650 L42,270 C42,102 195,24 380,24 C565,24 718,102 718,270 L718,650"
            fill="none"
            stroke="url(#archGold)"
            strokeWidth="3.5"
          />

          {/* Traditional Multi-Cusped Gujarati Arch Scallops */}
          <path
            d="M72,650 L72,284 Q74,244 102,226 Q102,184 142,164 Q152,120 202,106 Q226,64 282,64 Q324,34 380,34 Q436,34 478,64 Q534,64 558,106 Q608,120 618,164 Q658,184 658,226 Q686,244 688,284 L688,650"
            fill="none"
            stroke="url(#archGold)"
            strokeWidth="4.5"
          />
          <path
            d="M84,650 L84,288 Q86,252 112,235 Q113,196 150,176 Q162,135 208,122 Q232,82 286,80 Q328,52 380,52 Q432,52 474,80 Q528,82 552,122 Q598,135 610,176 Q647,196 648,235 Q674,252 676,288 L676,650"
            fill="none"
            stroke="rgba(255,239,198,0.65)"
            strokeWidth="2"
          />

          {/* Crown Lotus Crest */}
          <circle cx="380" cy="38" r="18" fill="#a8331c" stroke="#f5d27d" strokeWidth="2.5" />
          <circle cx="380" cy="38" r="8" fill="#f5d27d" />
        </svg>

        {/* Traditional Toran Garland across the Arch */}
        <div className="toran-holder">
          <ToranGarland />
        </div>

        {/* Carved Sandstone Pillars */}
        <CarvedPillar side="left" />
        <CarvedPillar side="right" />

        {/* Hanging Antique Brass Bells */}
        <HangingBell side="left" />
        <HangingBell side="right" />
      </div>

      {/* Cream Marble & Sandstone Sanctum Floor with Lotus Pedestal & Brass Diyas */}
      <div className="sanctum-floor">
        <div className="marble-inlay-ring" />
      </div>

      {/* Sculpted Lotus Pedestal anchored right below Dada's vastra */}
      <div className="lotus-pedestal">
        <svg viewBox="0 0 340 74" className="lotus-svg">
          <defs>
            <linearGradient id="lotusGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbe2a2" />
              <stop offset="55%" stopColor="#d8a24a" />
              <stop offset="100%" stopColor="#8d5c24" />
            </linearGradient>
            <linearGradient id="lotusPetal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fff3d6" />
              <stop offset="55%" stopColor="#e5b976" />
              <stop offset="100%" stopColor="#a66f35" />
            </linearGradient>
          </defs>
          {/* Pedestal Base Rim */}
          <ellipse cx="170" cy="52" rx="146" ry="16" fill="url(#lotusGold)" stroke="#7c4e1c" strokeWidth="1.4" />
          {/* Sculpted Lotus Petals */}
          {[-110, -82, -54, -27, 0, 27, 54, 82, 110].map((dx, i) => (
            <path
              key={i}
              d={`M${170 + dx - 22},48 Q${170 + dx},18 ${170 + dx + 22},48 Q${170 + dx},57 ${170 + dx - 22},48 Z`}
              fill="url(#lotusPetal)"
              stroke="#8c5823"
              strokeWidth="1.2"
            />
          ))}
          {/* Center Sindoor Jewel */}
          <ellipse cx="170" cy="48" rx="18" ry="6" fill="#b8321b" stroke="#fae095" strokeWidth="1.4" />
        </svg>
      </div>

      {/* Traditional Brass Oil Diyas */}
      <SanctumDiya side="left" lit={scene >= 1} />
      <SanctumDiya side="right" lit={scene >= 1} />
    </div>
  )
}
