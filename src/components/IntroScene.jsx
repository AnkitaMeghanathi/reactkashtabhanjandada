import { motion, AnimatePresence } from 'framer-motion'

/**
 * Scene 1 & early Scene 2 sacred Gujarati invocation centered cleanly
 * via flex anchor so Framer Motion transforms never offset horizontal alignment.
 */
export default function IntroScene({ scene, layout }) {
  const show = scene <= 2

  return (
    <AnimatePresence>
      {show && (
        <div className="intro-anchor" style={{ top: `${Math.max(84, layout.cy - 48)}px` }}>
          <motion.div
            className="intro-invocation"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: scene === 1 ? 0.96 : 0.42, y: 0 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <span className="intro-om">ॐ</span>
            <p className="intro-gujarati">શ્રદ્ધા • ભક્તિ • સમર્પણ</p>
            <span className="intro-rule" />
            <small className="intro-sub">SALANGPUR DHAM • DIVINE DARSHAN</small>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
