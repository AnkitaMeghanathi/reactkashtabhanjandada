import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TempleEnvironment from './components/TempleEnvironment'
import SanctumAtmosphere3D from './components/SanctumAtmosphere3D'
import DivineHalo from './components/DivineHalo'
import IntroScene from './components/IntroScene'
import ParticleCanvas from './components/ParticleCanvas'
import FinalFace from './components/FinalFace'
import DivineText from './components/DivineText'
import ReplayButton from './components/ReplayButton'
import { computeSanctumLayout } from './utils/sanctumLayout'

export default function App() {
  const [run, setRun] = useState(0)
  const [scene, setScene] = useState(1)
  const [complete, setComplete] = useState(false)
  const [hasImage, setHasImage] = useState(true)
  const [imgSize, setImgSize] = useState({ width: 799, height: 933 })
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800
  }))

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const layout = useMemo(
    () => computeSanctumLayout(viewport.width, viewport.height, imgSize.width, imgSize.height),
    [viewport.width, viewport.height, imgSize.width, imgSize.height]
  )

  const handleImageStatus = useCallback((loaded, dims) => {
    setHasImage(loaded)
    if (dims && dims.width && dims.height) {
      setImgSize(dims)
    }
  }, [])

  const handleSceneChange = useCallback((nextScene) => {
    setScene(nextScene)
  }, [])

  const handleComplete = useCallback(() => {
    setScene(5)
    setComplete(true)
  }, [])

  const handleReplay = useCallback(() => {
    setComplete(false)
    setScene(1)
    setRun((v) => v + 1)
  }, [])

  const handleSkip = useCallback(() => {
    setScene(5)
    setComplete(true)
  }, [])

  return (
    <main className={`darshan-experience ${scene >= 4 ? 'is-darshan-complete' : ''}`}>
      {/* Salangpur-Inspired Gujarati Sandstone & Antique Gold Temple Environment */}
      <TempleEnvironment scene={scene} layout={layout} />

      {/* Three.js 3D Drifting Marigold/Rose Petals & Golden Light Motes */}
      <SanctumAtmosphere3D scene={scene} />

      {/* Subtle Prabhamandala Halo strictly behind Dada */}
      <DivineHalo scene={scene} layout={layout} />

      {/* Golden Sanctum Glow behind Final Darshan */}
      <FinalFace visible={scene >= 4} layout={layout} />

      {/* Scene 1 Invocation */}
      <IntroScene scene={scene} layout={layout} />

      {/* Scenes 2-5 Progressive Particle Reconstruction & Crisp High-Res Portrait Reveal */}
      <ParticleCanvas
        key={run}
        layout={layout}
        forceComplete={complete}
        onSceneChange={handleSceneChange}
        onComplete={handleComplete}
        onImageStatus={handleImageStatus}
      />

      {/* Soft Warm Sanctum Frame Vignette */}
      <AnimatePresence>
        {scene >= 4 && (
          <motion.div
            className="sanctum-warm-vignette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Top Devotional Header Crest */}
      <header className="top-sacred-header">
        <span className="header-line" />
        <span className="header-gujarati">શ્રી કષ્ટભંજન દેવ</span>
        <span className="header-dot">•</span>
        <span className="header-eng">SALANGPUR DHAM</span>
        <span className="header-line" />
      </header>

      {/* Scene 5 Gujarati Devotional Typography */}
      <DivineText visible={complete} layout={layout} />

      {/* Minimal Replay / Skip Controls */}
      <nav className="darshan-controls" aria-label="Darshan playback controls">
        <ReplayButton onReplay={handleReplay} onSkip={handleSkip} complete={complete} />
      </nav>

      {!hasImage && (
        <div className="missing-image-notice" role="status">
          Please ensure <code>public/kashtbhanjan-reference.png</code> exists in the project.
        </div>
      )}
    </main>
  )
}
