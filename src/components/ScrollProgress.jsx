import { motion } from 'framer-motion'
import { useScrollProgress } from '../hooks/useScrollProgress'

export default function ScrollProgress() {
  const { progress, currentSection } = useScrollProgress()

  const sectionColors = {
    hero: '#A78BFA',
    vibe: '#FF6B8A',
    portfolio: '#FFAB91'
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Progress bar */}
      <motion.div
        className="h-1 origin-left"
        style={{
          backgroundColor: sectionColors[currentSection],
          scaleX: progress
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress }}
        transition={{ duration: 0.1 }}
      />

    </div>
  )
}