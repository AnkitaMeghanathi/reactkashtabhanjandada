import { useEffect, useRef } from 'react'
import { buildMaskedPortraitCanvas, samplePortraitParticles } from '../utils/portraitSampler'

const IMAGE_URL = '/kashtbhanjan-reference.png'

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4)
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Timeline milestones (in seconds)
const T_ENERGY = 1.4
const T_RECON_START = 2.4
const T_RECON_DUR = 5.1 // ends at 7.5s
const T_REVEAL_START = 7.1
const T_REVEAL_DUR = 1.55 // crystal-clear by 8.65s
const T_FINAL_TEXT = 8.65

/**
 * Orchestrates Scenes 1–5 on a high-DPR canvas:
 * - Scene 1: Temple awakening & floating golden dust
 * - Scene 2: Cardinal spiral divine energy awakening
 * - Scene 3: 6-stage progressive pixel reconstruction of Dada's authentic portrait
 * - Scene 4: Smooth crossfade to the full-resolution crisp masked photograph
 * - Scene 5: Pure crystal-clear Darshan with gentle camera push-in
 */
export default function ParticleCanvas({
  layout,
  forceComplete,
  onSceneChange,
  onComplete,
  onImageStatus
}) {
  const canvasRef = useRef(null)
  const layoutRef = useRef(layout)
  const forceCompleteRef = useRef(forceComplete)

  useEffect(() => {
    forceCompleteRef.current = forceComplete
  }, [forceComplete])

  useEffect(() => {
    layoutRef.current = layout
  }, [layout])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })

    let raf = 0
    let disposed = false
    let imageReady = false
    let maskedCanvas = null
    let particles = []
    let ambientMotes = []
    let lastScene = 1
    let completedNotified = false
    let simTime = 0
    let lastFrameNow = performance.now()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const image = new Image()
    image.src = IMAGE_URL

    function syncCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = layoutRef.current
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function rebuildParticles() {
      if (!maskedCanvas) return
      const sampled = samplePortraitParticles(maskedCanvas, layoutRef.current)
      particles = sampled.map((p) => ({
        ...p,
        finalColor: `rgb(${p.r},${p.g},${p.b})`,
        energyColor: `rgb(${p.tr},${p.tg},${p.tb})`,
        prevX: p.sx,
        prevY: p.sy
      }))
    }

    function initAmbientMotes(w, h) {
      ambientMotes = Array.from({ length: w < 640 ? 36 : 64 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.4,
        speed: 0.14 + Math.random() * 0.28,
        alpha: 0.14 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2
      }))
    }

    image.onload = () => {
      if (disposed) return
      maskedCanvas = buildMaskedPortraitCanvas(image)
      imageReady = true
      onImageStatus(true, { width: image.naturalWidth, height: image.naturalHeight })
      syncCanvasSize()
      rebuildParticles()
      simTime = 0
      lastFrameNow = performance.now()
      onSceneChange(1)
    }

    image.onerror = () => {
      if (!disposed) onImageStatus(false)
    }

    function handleResize() {
      syncCanvasSize()
      initAmbientMotes(layoutRef.current.width, layoutRef.current.height)
      if (imageReady) rebuildParticles()
    }

    syncCanvasSize()
    initAmbientMotes(layoutRef.current.width, layoutRef.current.height)
    window.addEventListener('resize', handleResize)

    function render(now) {
      if (disposed) return
      const curLayout = layoutRef.current
      const { width, height, px, py, pw, ph, cx, cy } = curLayout
      ctx.clearRect(0, 0, width, height)

      // Gentle ambient golden dust motes
      for (const m of ambientMotes) {
        if (!reducedMotion) {
          m.y -= m.speed
          m.x += Math.sin(now * 0.0004 + m.phase) * 0.16
          if (m.y < -6) {
            m.y = height + 6
            m.x = Math.random() * width
          }
        }
        ctx.globalAlpha = m.alpha
        ctx.fillStyle = '#f6d17a'
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const dt = Math.min(0.15, Math.max(0, (now - lastFrameNow) / 1000))
      lastFrameNow = now

      if (!imageReady) {
        raf = requestAnimationFrame(render)
        return
      }

      const jumpFinal = forceCompleteRef.current || reducedMotion
      if (!jumpFinal) {
        simTime += dt
      }
      const elapsed = jumpFinal ? 12 : simTime

      // Determine & emit scene milestones cleanly
      let nextScene = 1
      if (elapsed >= T_FINAL_TEXT) nextScene = 5
      else if (elapsed >= T_REVEAL_START) nextScene = 4
      else if (elapsed >= T_RECON_START) nextScene = 3
      else if (elapsed >= T_ENERGY) nextScene = 2

      if (nextScene !== lastScene) {
        lastScene = nextScene
        onSceneChange(nextScene)
      }

      const energyProgress = clamp01((elapsed - T_ENERGY) / (T_RECON_START - T_ENERGY + 0.6))
      const reconProgress = clamp01((elapsed - T_RECON_START) / T_RECON_DUR)
      const revealAlpha = easeInOutCubic(clamp01((elapsed - T_REVEAL_START) / T_REVEAL_DUR))
      const particleFade = 1 - revealAlpha

      // Subtle serene camera push-in during Scene 4 & 5
      const zoomT = clamp01((elapsed - T_REVEAL_START) / 4.2)
      const cameraScale = 1 + easeInOutCubic(zoomT) * 0.026

      ctx.save()
      if (cameraScale > 1.0001) {
        ctx.translate(cx, cy)
        ctx.scale(cameraScale, cameraScale)
        ctx.translate(-cx, -cy)
      }

      // Render particles during Scenes 2, 3 & early Scene 4 crossfade
      if (elapsed >= T_ENERGY * 0.7 && particleFade > 0.01) {
        const energyIntro = easeOutQuart(clamp01((elapsed - T_ENERGY * 0.7) / 1.4))

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const local = clamp01((reconProgress - p.delay) / p.duration)
          const eased = easeOutQuart(local)

          let x
          let y

          if (local <= 0.001) {
            // Scene 2: Four graceful cardinal spiral energy streams (no hollow donut gap)
            const pull = energyProgress * 0.65
            const streamAngle = p.orbitAngle + simTime * 1.15 * p.spinDir + p.phase * 0.35
            const dynamicR = p.orbitRadius * (1.28 - pull * 0.72) * (0.35 + 0.65 * p.depth)
            const vx = cx + Math.cos(streamAngle) * dynamicR
            const vy = cy + Math.sin(streamAngle) * dynamicR * 0.92
            x = p.sx + (vx - p.sx) * energyIntro
            y = p.sy + (vy - p.sy) * energyIntro
          } else {
            // Scene 3: Spiral convergence directly to sampled pixel coordinates
            const vortexAngle = p.orbitAngle + (1 - eased) * 1.85 * p.spinDir + p.phase * 0.35
            const dynamicR = p.orbitRadius * 0.52 * (0.35 + 0.65 * p.depth)
            const vx = cx + Math.cos(vortexAngle) * dynamicR
            const vy = cy + Math.sin(vortexAngle) * dynamicR * 0.92
            const startX = p.sx + (vx - p.sx) * energyIntro
            const startY = p.sy + (vy - p.sy) * energyIntro
            const spiral = (1 - eased) * 18 * p.depth
            x = startX + (p.tx - startX) * eased + Math.cos(vortexAngle) * spiral
            y = startY + (p.ty - startY) * eased + Math.sin(vortexAngle) * spiral
          }

          const colorBlend = clamp01((local - 0.35) / 0.55)
          const pAlpha = p.alpha * particleFade * Math.min(1, 0.22 + energyIntro * 0.78 + eased * 0.22)

          if (pAlpha > 0.015) {
            // Short, delicate tapered stardust trail (capped to 14px so it never forms harsh chord lines)
            const dx = x - p.prevX
            const dy = y - p.prevY
            const dist = Math.hypot(dx, dy)

            ctx.fillStyle = colorBlend > 0.55 ? p.finalColor : p.energyColor

            if (dist > 2.2 && local < 0.9) {
              const trailLen = Math.min(14, dist * 0.65)
              const inv = trailLen / dist
              ctx.globalAlpha = pAlpha * 0.34
              ctx.strokeStyle = colorBlend > 0.55 ? p.finalColor : p.energyColor
              ctx.lineWidth = p.size * 0.75
              ctx.beginPath()
              ctx.moveTo(x - dx * inv, y - dy * inv)
              ctx.lineTo(x, y)
              ctx.stroke()
            }

            ctx.globalAlpha = pAlpha
            const sz = p.size * (1 + (1 - eased) * 0.35)
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz)
          }

          p.prevX = x
          p.prevY = y
        }
        ctx.globalAlpha = 1
      }

      // Scene 4 & 5: Crystal-clear, native-DPR masked authentic Dada photograph
      if (revealAlpha > 0.005 && maskedCanvas) {
        ctx.globalAlpha = revealAlpha
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(maskedCanvas, px, py, pw, ph)
        ctx.globalAlpha = 1
      }

      ctx.restore()

      if (elapsed >= T_FINAL_TEXT && !completedNotified) {
        completedNotified = true
        onComplete()
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', handleResize)
    }
  }, [onComplete, onImageStatus, onSceneChange])

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-label="Sacred particle reconstruction and crystal-clear Darshan of Shree Kashtbhanjan Dada"
    />
  )
}
