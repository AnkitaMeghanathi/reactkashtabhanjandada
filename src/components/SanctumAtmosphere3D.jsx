import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Creates a soft radial glow texture on an offscreen canvas for Three.js sprites.
 */
function createGlowTexture() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 248, 220, 1)')
  grad.addColorStop(0.35, 'rgba(246, 198, 98, 0.72)')
  grad.addColorStop(0.7, 'rgba(222, 118, 36, 0.2)')
  grad.addColorStop(1, 'rgba(222, 118, 36, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

/**
 * Creates a soft organic rose/marigold petal alpha texture so 3D petals
 * have natural rounded curves instead of sharp rectangular edges.
 */
function createPetalTexture() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, 64, 64)
  ctx.beginPath()
  ctx.moveTo(32, 60)
  ctx.bezierCurveTo(10, 48, 6, 18, 22, 7)
  ctx.quadraticCurveTo(32, 2, 42, 7)
  ctx.bezierCurveTo(58, 18, 54, 48, 32, 60)
  ctx.closePath()
  const grad = ctx.createRadialGradient(32, 26, 4, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.75, 'rgba(255,255,255,0.94)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grad
  ctx.fill()
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

/**
 * Three.js 3D Sanctum Atmosphere:
 * Renders tumbling marigold & rose flower petals across Z-depth and rising golden
 * dust/incense motes with subtle pointer parallax. Falls back gracefully if WebGL
 * is unavailable.
 */
export default function SanctumAtmosphere3D({ scene }) {
  const containerRef = useRef(null)
  const sceneStageRef = useRef(scene)

  useEffect(() => {
    sceneStageRef.current = scene
  }, [scene])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return undefined
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const threeScene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 60)
    camera.position.z = 16

    // Warm temple lighting for 3D flower petals
    const ambientLight = new THREE.AmbientLight(0xfff1d2, 1.2)
    threeScene.add(ambientLight)
    const dirLight = new THREE.DirectionalLight(0xffcf7a, 1.1)
    dirLight.position.set(2, 6, 8)
    threeScene.add(dirLight)

    // Sculpted curved flower petal geometry
    const petalGeo = new THREE.PlaneGeometry(0.24, 0.34, 4, 4)
    const pos = petalGeo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i)
      const py = pos.getY(i)
      const curve = Math.sin((py + 0.17) * 5.2) * 0.045 - Math.abs(px) * 0.18
      pos.setZ(i, curve)
      // Taper base of petal
      if (py < 0) pos.setX(i, px * (0.65 + (py + 0.17) * 2.0))
    }
    petalGeo.computeVertexNormals()

    const petalTex = createPetalTexture()
    const petalColors = [0xe87b1e, 0xf2ae38, 0xc93b1d, 0xf6c96e]
    const petalMaterials = petalColors.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          map: petalTex,
          alphaTest: 0.08,
          roughness: 0.55,
          metalness: 0.05,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88
        })
    )

    const isMobile = window.innerWidth < 640
    const petalCount = isMobile ? 28 : 52
    const petals = []

    for (let i = 0; i < petalCount; i++) {
      const mesh = new THREE.Mesh(petalGeo, petalMaterials[i % petalMaterials.length])
      const xSpread = isMobile ? 7.5 : 13
      mesh.position.set(
        (Math.random() - 0.5) * xSpread * 2,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8 - 1
      )
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
      const s = 0.65 + Math.random() * 0.75
      mesh.scale.set(s, s, s)
      threeScene.add(mesh)
      petals.push({
        mesh,
        fallSpeed: 0.42 + Math.random() * 0.55,
        swayAmp: 0.35 + Math.random() * 0.65,
        swayFreq: 0.45 + Math.random() * 0.55,
        rotX: (Math.random() - 0.5) * 0.8,
        rotY: (Math.random() - 0.5) * 0.9,
        rotZ: (Math.random() - 0.5) * 0.6,
        phase: Math.random() * Math.PI * 2,
        xBase: mesh.position.x
      })
    }

    // 3D Rising Golden Dust / Incense Motes
    const moteCount = isMobile ? 120 : 220
    const motePositions = new Float32Array(moteCount * 3)
    const moteSpeeds = new Float32Array(moteCount)
    const motePhases = new Float32Array(moteCount)

    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 20
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 14
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1
      moteSpeeds[i] = 0.2 + Math.random() * 0.45
      motePhases[i] = Math.random() * Math.PI * 2
    }

    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3))
    const glowTex = createGlowTexture()
    const moteMat = new THREE.PointsMaterial({
      size: isMobile ? 0.19 : 0.22,
      map: glowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    const motes = new THREE.Points(moteGeo, moteMat)
    threeScene.add(motes)

    // Pointer parallax target
    let targetCamX = 0
    let targetCamY = 0
    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      targetCamX = nx * 0.45
      targetCamY = -ny * 0.28
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    let raf = 0
    let lastTime = performance.now()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now * 0.001

      if (!reducedMotion) {
        const energyBoost = sceneStageRef.current >= 4 ? 1.15 : 1.0
        for (const p of petals) {
          p.mesh.position.y -= p.fallSpeed * dt * energyBoost
          p.mesh.position.x = p.xBase + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp
          p.mesh.rotation.x += p.rotX * dt
          p.mesh.rotation.y += p.rotY * dt
          p.mesh.rotation.z += p.rotZ * dt
          if (p.mesh.position.y < -7.6) {
            p.mesh.position.y = 7.6 + Math.random() * 1.5
            p.xBase = (Math.random() - 0.5) * (isMobile ? 14 : 24)
          }
        }

        const arr = moteGeo.attributes.position.array
        for (let i = 0; i < moteCount; i++) {
          const iy = i * 3 + 1
          arr[iy] += moteSpeeds[i] * dt
          arr[i * 3] += Math.sin(t * 0.7 + motePhases[i]) * 0.003
          if (arr[iy] > 7.4) {
            arr[iy] = -7.4
          }
        }
        moteGeo.attributes.position.needsUpdate = true

        camera.position.x += (targetCamX - camera.position.x) * 0.04
        camera.position.y += (targetCamY - camera.position.y) * 0.04
        camera.lookAt(0, 0, 0)
      }

      renderer.render(threeScene, camera)
      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      petalGeo.dispose()
      petalTex.dispose()
      petalMaterials.forEach((m) => m.dispose())
      moteGeo.dispose()
      moteMat.dispose()
      glowTex.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className="atmosphere-3d" aria-hidden="true" />
}
