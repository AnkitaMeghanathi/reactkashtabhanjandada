/**
 * Image-based pixel sampling and high-resolution sanctum masking for
 * public/kashtbhanjan-reference.png (799x933).
 *
 * Preserves 100% of Dada's authentic face, crown/paghdi, plume, gada, tail,
 * kundals, and peacock-feather vastra while softly feathering the outer perimeter
 * and bottom watermark strip so the portrait blends naturally inside the sanctum.
 */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * Computes a smooth alpha mask for normalized coordinates (nx, ny in 0..1)
 * without ever clipping Dada's face, gada, tail, turban, or ornaments.
 */
export function computeSanctumMaskAlpha(nx, ny, r, g, b) {
  // Soft perimeter blend
  const leftFade = smoothstep(0.015, 0.085, nx)
  const rightFade = smoothstep(0.015, 0.075, 1 - nx)
  const topFade = smoothstep(0.012, 0.065, ny)
  // Fade bottom ~10% smoothly into the lotus pedestal, hiding the bottom caption strip.
  const bottomFade = 1 - smoothstep(0.815, 0.905, ny)

  let mask = leftFade * rightFade * topFade * bottomFade

  // Cleanly mask out the small circular logo at the bottom-left corner.
  if (nx < 0.19 && ny > 0.83) {
    const cornerDist = Math.hypot((nx - 0.19) / 0.16, (ny - 0.83) / 0.12)
    mask *= 1 - smoothstep(0.15, 0.85, cornerDist)
  }

  // Superellipse outer sanctum arch vignette (p = 3.8 preserves upper-left gada and upper-right tail).
  const dx = Math.abs((nx - 0.515) / 0.505)
  const dy = Math.abs((ny - 0.455) / 0.475)
  const superR = Math.pow(Math.pow(dx, 3.8) + Math.pow(dy, 3.8), 1 / 3.8)
  const archFade = 1 - smoothstep(0.84, 1.07, superR)
  mask *= archFade

  // Gentle outer-backdrop dissolve only for dark studio-brown margin pixels outside the core subject.
  const luma = 0.299 * r + 0.587 * g + 0.114 * b
  const inFaceCore = Math.hypot((nx - 0.53) / 0.22, (ny - 0.58) / 0.19) < 1
  const inTailTip = nx > 0.80 && ny > 0.26 && ny < 0.50
  if (!inFaceCore && !inTailTip && luma < 44 && superR > 0.68) {
    const bgStrength = smoothstep(44, 16, luma) * smoothstep(0.68, 0.96, superR)
    mask *= 1 - bgStrength * 0.72
  }

  return clamp01(mask)
}

/**
 * Classifies each sampled pixel into the 6 progressive sacred reconstruction stages:
 * 0: Crown (paghdi/plume/brooch), golden gada, kundals & tail
 * 1: Forehead & sacred tilak
 * 2: Eyes & eyebrows
 * 3: Nose & cheeks
 * 4: Mouth, mustache & complete facial structure
 * 5: Draped saffron cloth & peacock-feather vastra
 */
export function classifySacredStage(nx, ny) {
  // Stage 1: Forehead & Tilak
  if (nx >= 0.42 && nx <= 0.64 && ny >= 0.425 && ny < 0.515) {
    return 1
  }
  // Stage 2: Eyes & Eyebrows
  if (nx >= 0.37 && nx <= 0.70 && ny >= 0.495 && ny < 0.602) {
    return 2
  }
  // Stage 3: Nose & Cheeks
  if (nx >= 0.40 && nx <= 0.69 && ny >= 0.585 && ny < 0.662) {
    return 3
  }
  // Stage 4: Mouth, Mustache & Facial Structure / Chin
  if (nx >= 0.37 && nx <= 0.71 && ny >= 0.64 && ny <= 0.735) {
    return 4
  }
  // Stage 0: Crown, Paghdi, Plume, Gada, Tail & Kundals
  const inLeftKundal = nx >= 0.34 && nx <= 0.47 && ny >= 0.54 && ny <= 0.73
  const inRightKundal = nx >= 0.66 && nx <= 0.82 && ny >= 0.46 && ny <= 0.66
  const inUpperCrownGadaTail = ny < 0.52 && !(nx < 0.26 && ny > 0.47)
  if (inUpperCrownGadaTail || inLeftKundal || inRightKundal) {
    return 0
  }
  // Stage 5: Remaining decorative details (draped saffron cloth & peacock-feather vastra)
  return 5
}

/**
 * Builds an offscreen high-resolution masked portrait canvas from the authentic
 * reference image so Scene 4/5 can crossfade to razor-sharp native pixels.
 */
export function buildMaskedPortraitCanvas(image) {
  const w = image.naturalWidth
  const h = image.naturalHeight
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(image, 0, 0, w, h)

  const imgData = ctx.getImageData(0, 0, w, h)
  const data = imgData.data

  for (let y = 0; y < h; y++) {
    const ny = y / h
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4
      const r = data[idx]
      const g = data[idx + 1]
      const b = data[idx + 2]
      const a = data[idx + 3] / 255
      const mask = computeSanctumMaskAlpha(x / w, ny, r, g, b)
      data[idx + 3] = Math.round(a * mask * 255)
    }
  }

  ctx.putImageData(imgData, 0, 0)
  return canvas
}

// Timing windows (in normalized Scene-3 progress 0..1) for each of the 6 sacred stages.
const STAGE_WINDOWS = [
  { start: 0.00, dur: 0.38 }, // 0: Crown, Paghdi, Gada, Kundals & Tail
  { start: 0.16, dur: 0.34 }, // 1: Forehead & Tilak
  { start: 0.28, dur: 0.36 }, // 2: Eyes & Eyebrows
  { start: 0.40, dur: 0.34 }, // 3: Nose & Cheeks
  { start: 0.52, dur: 0.34 }, // 4: Mouth & Complete Facial Structure
  { start: 0.62, dur: 0.38 }  // 5: Remaining Decorative Details
]

// Energy palette tints used during Scene 2 before particles lock into their authentic colors.
const DIVINE_TINTS = [
  [244, 198, 92],  // Antique gold
  [232, 126, 36],  // Deep saffron
  [196, 54, 30],   // Sindoor red
  [255, 240, 200]  // Golden-white light
]

/**
 * Samples pixels from the masked portrait into structured particle descriptors
 * for Scene 2 (divine energy awakening) & Scene 3 (progressive face reconstruction).
 */
export function samplePortraitParticles(maskedCanvas, layout) {
  const { width, height, px, py, pw, ph, cx, cy, isMobile } = layout

  const sampleCanvas = document.createElement('canvas')
  sampleCanvas.width = pw
  sampleCanvas.height = ph
  const sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true })
  sCtx.imageSmoothingEnabled = true
  sCtx.imageSmoothingQuality = 'high'
  sCtx.drawImage(maskedCanvas, 0, 0, pw, ph)

  const pixels = sCtx.getImageData(0, 0, pw, ph).data
  const baseStep = isMobile ? 4 : 3
  const raw = []

  for (let y = 0; y < ph; y += baseStep) {
    const ny = y / ph
    for (let x = 0; x < pw; x += baseStep) {
      const idx = (y * pw + x) * 4
      const r = pixels[idx]
      const g = pixels[idx + 1]
      const b = pixels[idx + 2]
      const alpha = pixels[idx + 3] / 255
      if (alpha < 0.16) continue

      const nx = x / pw
      const luma = 0.299 * r + 0.587 * g + 0.114 * b
      // Prioritize brighter facial/ornament details and skip ultra-dark perimeter filler particles.
      if (luma < 24 && ny < 0.45 && (nx < 0.12 || nx > 0.88)) continue

      const stage = classifySacredStage(nx, ny)
      const win = STAGE_WINDOWS[stage]
      const jitter = (Math.random() - 0.5) * 0.08
      const delay = clamp01(win.start + Math.random() * 0.09 + jitter * 0.5)
      const duration = Math.max(0.24, win.dur + (Math.random() - 0.5) * 0.07)

      // Spawn from all four cardinal directions with organic depth.
      const side = Math.floor(Math.random() * 4)
      let sx, sy
      if (side === 0) {
        sx = Math.random() * width
        sy = -30 - Math.random() * height * 0.35
      } else if (side === 1) {
        sx = width + 30 + Math.random() * width * 0.35
        sy = Math.random() * height
      } else if (side === 2) {
        sx = Math.random() * width
        sy = height + 30 + Math.random() * height * 0.35
      } else {
        sx = -30 - Math.random() * width * 0.35
        sy = Math.random() * height
      }

      const tx = px + x
      const ty = py + y
      const angleToCenter = Math.atan2(ty - cy, tx - cx)
      const tint = DIVINE_TINTS[(x + y + stage) % DIVINE_TINTS.length]

      // Fine-detail facial regions get tighter particles for crisp intermediate preview.
      const isFaceDetail = stage >= 1 && stage <= 4
      const size = isFaceDetail
        ? 0.95 + Math.random() * 0.55
        : 1.05 + Math.random() * 0.85

      raw.push({
        sx,
        sy,
        tx,
        ty,
        stage,
        delay,
        duration,
        size,
        r,
        g,
        b,
        tr: tint[0],
        tg: tint[1],
        tb: tint[2],
        alpha,
        orbitAngle: angleToCenter + (Math.random() - 0.5) * 1.4,
        orbitRadius: 45 + Math.random() * (isMobile ? 95 : 170),
        spinDir: (x + y) % 2 === 0 ? 1 : -1,
        depth: 0.55 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2
      })
    }
  }

  // Cap particle count smoothly for 60fps performance while keeping facial detail dense.
  const cap = isMobile ? 8500 : 14500
  if (raw.length <= cap) return raw

  const result = []
  const stride = raw.length / cap
  for (let i = 0; i < raw.length; i++) {
    // Always bias toward preserving stages 1-4 (facial features).
    const p = raw[i]
    if (p.stage >= 1 && p.stage <= 4) {
      if (i % 2 === 0 || result.length < cap * 0.65) result.push(p)
    } else if (Math.floor(i / stride) !== Math.floor((i - 1) / stride)) {
      result.push(p)
    }
  }
  return result.slice(0, cap)
}
