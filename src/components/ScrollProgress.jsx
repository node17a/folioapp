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

      {/* Section indicator */}
      <div className="absolute top-4 right-4 pointer-events-auto">
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium"
          style={{ color: sectionColors[currentSection] }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {currentSection.charAt(0).toUpperCase() + currentSection.slice(1)}
        </motion.div>
      </div>
    </div>
  )
}