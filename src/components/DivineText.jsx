import { motion, AnimatePresence } from 'framer-motion'

/**
 * Scene 5 sacred Gujarati devotional typography rendered cleanly below the
 * lotus pedestal with traditional antique-gold and sindoor-red styling.
 */
export default function DivineText({ visible, layout }) {
  const topOffset = Math.min(layout.height - 122, layout.pedestalY + (layout.isMobile ? 22 : 28))

  return (
    <AnimatePresence>
      {visible && (
        <div className="divine-text-anchor" style={{ top: `${topOffset}px` }}>
          <motion.section
            className="divine-text-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mantra-divider">
              <span className="mantra-lotus">❁</span>
            </div>
            <h1>॥ જય શ્રી કષ્ટભંજન દેવ ॥</h1>
            <p>શ્રી હનુમતે નમઃ</p>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  )
}
