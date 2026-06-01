import { useEffect } from 'react'
import { motion } from 'framer-motion'
import OrbComponent from '../OrbComponent'

const CHAR_ORBS = [
  { size: 82,  style: { left: '8%',   top: '14%'    }, palette: 0, float: 5,  morph: 7,  shift: 4  },
  { size: 130, style: { left: '12%',  bottom: '14%' }, palette: 3, float: 8,  morph: 10, shift: 6  },
  { size: 98,  style: { right: '10%', top: '18%'    }, palette: 2, float: 7,  morph: 9,  shift: 5  },
  { size: 62,  style: { right: '13%', bottom: '18%' }, palette: 4, float: 5,  morph: 7,  shift: 3  },
]

export default function SynthesizingScreen({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 3200)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <motion.div
      className="bg-background font-sora min-h-screen flex items-center justify-center overflow-hidden relative"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo */}
      <div className="fixed left-16 top-8">
        <span className="text-2xl font-semibold tracking-tight text-on-surface">FOLIO.</span>
      </div>

      {/* Scattered character orbs */}
      {CHAR_ORBS.map((o, i) => (
        <div key={i} className="fixed pointer-events-none z-0" style={o.style}>
          <OrbComponent
            size={o.size} paletteIndex={o.palette} hasEyes
            floatDuration={o.float} morphDuration={o.morph} shiftDuration={o.shift}
          />
        </div>
      ))}

      {/* Main content */}
      <main className="relative flex flex-col items-center justify-center w-full min-h-screen z-10">
        <motion.h1
          className="text-[44px] font-semibold tracking-tight text-primary mb-10"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Synthesizing...
        </motion.h1>

        {/* Central orb — largest, palette 1, no eyes */}
        <motion.div className="relative"
          initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Extra heroic outer halo */}
          <motion.div className="absolute rounded-full pointer-events-none" style={{
            inset: -80,
            background: 'radial-gradient(circle, rgba(167,139,250,0.28) 0%, rgba(255,107,138,0.14) 50%, transparent 70%)',
            filter: 'blur(70px)',
          }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.35, 0.7, 0.35] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          />
          <OrbComponent
            size={320} paletteIndex={1}
            floatDuration={7} morphDuration={10} shiftDuration={5}
          />
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="text-2xl font-light italic text-on-surface-variant mt-10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        >
          making magic work...
        </motion.p>

        {/* Progress bar */}
        <div className="w-48 h-[2px] bg-on-surface/5 rounded-full overflow-hidden mt-8">
          <motion.div className="h-full bg-secondary rounded-full"
            initial={{ width: 0 }} animate={{ width: '100%' }}
            transition={{ duration: 3.2, ease: 'linear' }}
          />
        </div>
      </main>
    </motion.div>
  )
}
