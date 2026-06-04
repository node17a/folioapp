import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import OrbComponent from '../OrbComponent'

// ── Vibe definitions with full per-vibe themes ────────────────────────────────
const VIBES = [
  {
    id: 'coral', label: 'Coral & Warm',
    desc: 'Warm grids, coral gradients, bold colour. Built for designers, marketers, and startup founders who lead with personality.',
    palette: 6,
    theme: {
      dark: false,
      bg:        '#FFF0F3',
      text:      '#2D0F18',
      subtext:   '#9B5060',
      accent:    '#FF4D6D',
      navBg:     'rgba(255,240,243,0.82)',
      navBorder: 'rgba(255,77,109,0.14)',
      cardBg:    'rgba(255,255,255,0.72)',
      ringColor: 'rgba(255,77,109,0.60)',
      btnBg:     '#FF4D6D',
      btnText:   '#fff',
    },
  },
  {
    id: 'lavender', label: 'Lavender & Dreamy',
    desc: 'Soft gradients, airy whitespace, dreamy purple tones. Perfect for UX designers, illustrators, and writers who think in feelings.',
    palette: 1,
    theme: {
      dark: false,
      bg:        '#F0EAFF',
      text:      '#1A0E40',
      subtext:   '#6248A8',
      accent:    '#8B5CF6',
      navBg:     'rgba(240,234,255,0.82)',
      navBorder: 'rgba(139,92,246,0.14)',
      cardBg:    'rgba(255,255,255,0.70)',
      ringColor: 'rgba(139,92,246,0.60)',
      btnBg:     '#8B5CF6',
      btnText:   '#fff',
    },
  },
  {
    id: 'emerald', label: 'Dark Green & Editorial',
    desc: 'Dark editorial layouts, earthy forest greens, high-contrast headlines. For art directors, journalists, and senior creatives.',
    palette: 7,
    theme: {
      dark: true,
      bg:        '#0C1E14',
      text:      '#E6F4EA',
      subtext:   '#7AB890',
      accent:    '#3ECF6B',
      navBg:     'rgba(12,30,20,0.90)',
      navBorder: 'rgba(62,207,107,0.16)',
      cardBg:    'rgba(255,255,255,0.06)',
      ringColor: 'rgba(62,207,107,0.70)',
      btnBg:     '#3ECF6B',
      btnText:   '#0C1E14',
    },
  },
  {
    id: 'navy', label: 'Navy & Moody',
    desc: 'Deep navy backgrounds, sharp type, zero noise. Built for engineers, product managers, and consultants who let the work talk.',
    palette: 8,
    theme: {
      dark: true,
      bg:        '#07091E',
      text:      '#E8EAF8',
      subtext:   '#8890CC',
      accent:    '#6374E0',
      navBg:     'rgba(7,9,30,0.90)',
      navBorder: 'rgba(99,116,224,0.16)',
      cardBg:    'rgba(255,255,255,0.05)',
      ringColor: 'rgba(99,116,224,0.70)',
      btnBg:     '#6374E0',
      btnText:   '#fff',
    },
  },
  {
    id: 'gold', label: 'Golden & Ethereal',
    desc: 'Amber warmth, luxury spacing, refined serif type. For freelancers, brand strategists, and entrepreneurs who build things that last.',
    palette: 5,
    theme: {
      dark: false,
      bg:        '#FFF8EE',
      text:      '#2A1600',
      subtext:   '#7A500E',
      accent:    '#D97706',
      navBg:     'rgba(255,248,238,0.82)',
      navBorder: 'rgba(217,119,6,0.14)',
      cardBg:    'rgba(255,255,255,0.72)',
      ringColor: 'rgba(217,119,6,0.60)',
      btnBg:     '#D97706',
      btnText:   '#fff',
    },
  },
]

// Pentagon cluster: 340 × 430 px container
const CLUSTER = [
  { id: 'coral',    size: 148, top:   0, left:  96, palette: 6 },
  { id: 'lavender', size: 110, top: 158, left:   0, palette: 1 },
  { id: 'emerald',  size: 110, top: 158, left: 230, palette: 7 },
  { id: 'navy',     size: 120, top: 292, left:  18, palette: 8 },
  { id: 'gold',     size: 110, top: 298, left: 196, palette: 5 },
]

const FLOAT = [
  { dur: 4.0, dist: -7  },
  { dur: 5.5, dist: -10 },
  { dur: 3.5, dist: -6  },
  { dur: 6.0, dist: -9  },
  { dur: 4.8, dist: -8  },
]

export default function ChooseVibeScreen({ onSelect }) {
  const [selected, setSelected] = useState('coral')
  const vibe  = VIBES.find(v => v.id === selected)
  const theme = vibe.theme

  return (
    <motion.div
      className="font-sora min-h-screen overflow-x-hidden relative"
      animate={{ backgroundColor: theme.bg }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      {/* ── NavBar ── */}
      <motion.header
        className="backdrop-blur-xl border-b sticky top-0 z-50 h-20"
        animate={{ backgroundColor: theme.navBg, borderColor: theme.navBorder }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      >
        <div className="flex justify-between items-center px-5 md:px-16 w-full max-w-[1200px] mx-auto h-full">
          <motion.img
            src="/folio-logo.png"
            alt="FOLIO"
            className="h-9 w-auto"
            animate={{ filter: theme.dark ? 'invert(1)' : 'invert(0)' }}
            transition={{ duration: 0.7 }}
          />
          <div className="flex items-center gap-6">
            <motion.a
              className="font-medium text-sm transition-colors"
              animate={{ color: theme.subtext }}
              transition={{ duration: 0.7 }}
              href="#"
            >
              How it works
            </motion.a>
            <motion.button
              className="px-5 py-2 text-sm font-semibold rounded-full"
              animate={{ backgroundColor: theme.btnBg, color: theme.btnText }}
              transition={{ duration: 0.7 }}
            >
              Log In
            </motion.button>
          </div>
        </div>
      </motion.header>

      <main className="max-w-[1200px] mx-auto px-5 md:px-16 py-16">

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-semibold tracking-tight"
            animate={{ color: theme.text }}
            transition={{ duration: 0.7 }}
          >
            Choose your vibe.
          </motion.h1>
          <motion.p
            className="mt-4 text-base font-light"
            animate={{ color: theme.subtext }}
            transition={{ duration: 0.7 }}
          >
            Your portfolio adapts to match the one you pick.
          </motion.p>
        </motion.div>

        {/* ── 3-column layout ── */}
        <div className="grid grid-cols-[1fr_340px_1fr] gap-8 items-center max-w-[900px] mx-auto">

          {/* Left labels */}
          <div className="flex flex-col gap-10">
            {VIBES.slice(0, 3).map((v, i) => (
              <VibeLabel
                key={v.id} vibe={v} theme={theme} isSelected={selected === v.id}
                onSelect={setSelected} delay={i * 0.08} align="right"
              />
            ))}
          </div>

          {/* Centre orb cluster */}
          <div className="flex flex-col items-center gap-10">
            <div className="relative" style={{ width: 340, height: 430 }}>
              {CLUSTER.map((o, idx) => (
                <motion.div
                  key={o.id}
                  className="absolute"
                  style={{ top: o.top, left: o.left, width: o.size, height: o.size }}
                  animate={{ y: [0, FLOAT[idx].dist, 0] }}
                  transition={{ duration: FLOAT[idx].dur, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <motion.div
                    className="cursor-pointer w-full h-full"
                    animate={{
                      scale:  selected === o.id ? 1.2  : 1,
                      filter: selected === o.id
                        ? 'brightness(1.15) saturate(1.1)'
                        : 'brightness(0.78) saturate(0.9)',
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    onClick={() => setSelected(o.id)}
                  >
                    <OrbComponent
                      size={o.size}
                      paletteIndex={o.palette}
                      hasEyes
                      noGlow={!theme.dark}
                      floatDuration={6 + o.size * 0.02}
                      morphDuration={8 + o.size * 0.02}
                      shiftDuration={5 + o.size * 0.015}
                      opacity={selected === o.id ? 1 : 0.68}
                    />
                  </motion.div>
                </motion.div>
              ))}

              {/* Ambient glow behind cluster — stronger on dark themes */}
              <motion.div
                className="absolute inset-0 -z-10 rounded-full pointer-events-none"
                animate={{ background: theme.dark
                  ? `radial-gradient(circle, ${theme.accent}22 0%, transparent 70%)`
                  : 'rgba(255,255,255,0.25)'
                }}
                transition={{ duration: 0.7 }}
                style={{ filter: 'blur(60px)' }}
              />
            </div>

            {/* Select button */}
            <motion.button
              onClick={() => onSelect(vibe)}
              className="px-14 py-4 text-sm font-semibold tracking-widest rounded-full"
              animate={{ backgroundColor: theme.btnBg, color: theme.btnText }}
              whileHover={{ scale: 1.04, opacity: 0.92 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.5 }}
            >
              SELECT
            </motion.button>
          </div>

          {/* Right labels */}
          <div className="flex flex-col gap-10">
            {VIBES.slice(3, 5).map((v, i) => (
              <VibeLabel
                key={v.id} vibe={v} theme={theme} isSelected={selected === v.id}
                onSelect={setSelected} delay={i * 0.08} align="left"
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        className="border-t w-full mt-16 backdrop-blur-sm"
        animate={{ backgroundColor: theme.navBg, borderColor: theme.navBorder }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-16 py-10 w-full max-w-[1200px] mx-auto gap-6">
          <motion.img
            src="/folio-logo.png"
            alt="FOLIO"
            className="h-8 w-auto"
            animate={{ filter: theme.dark ? 'invert(1)' : 'invert(0)' }}
            transition={{ duration: 0.7 }}
          />
          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy', 'Terms', 'Community', 'Guidelines'].map(l => (
              <motion.a
                key={l}
                className="text-sm font-light"
                animate={{ color: theme.subtext }}
                transition={{ duration: 0.7 }}
                href="#"
              >
                {l}
              </motion.a>
            ))}
          </div>
          <motion.div
            className="text-xs font-light opacity-50"
            animate={{ color: theme.subtext }}
            transition={{ duration: 0.7 }}
          >
            2026 FOLIO. All rights reserved.
          </motion.div>
        </div>
      </motion.footer>
    </motion.div>
  )
}

// ── Vibe label ────────────────────────────────────────────────────────────────
function VibeLabel({ vibe, theme, isSelected, onSelect, delay = 0, align = 'left' }) {
  return (
    <motion.div
      layout
      className={`cursor-pointer ${align === 'right' ? 'text-right' : 'text-left'}`}
      initial={{ opacity: 0, x: align === 'right' ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: align === 'right' ? -3 : 3 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
      onClick={() => onSelect(vibe.id)}
    >
      {/* Label row — accent dot + name */}
      <div className={`flex items-center gap-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        <motion.span
          className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
          animate={{
            backgroundColor: isSelected ? theme.accent : theme.subtext,
            scale: isSelected ? 1.4 : 1,
            opacity: isSelected ? 1 : 0.4,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        />
        <motion.h3
          className="font-semibold text-sm leading-tight"
          animate={{
            color: isSelected ? theme.accent : theme.text,
            opacity: isSelected ? 1 : 0.5,
          }}
          transition={{ duration: 0.35 }}
        >
          {vibe.label}
        </motion.h3>
      </div>

      {/* Description — only mounts when selected, springs in */}
      <AnimatePresence>
        {isSelected && (
          <motion.p
            key={vibe.id}
            className={`text-xs font-light leading-relaxed mt-2 max-w-[168px] ${align === 'right' ? 'ml-auto' : ''}`}
            style={{ color: theme.subtext }}
            initial={{ opacity: 0, y: 10, scale: 0.95, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0,  scale: 1,    filter: 'blur(0px)' }}
            exit={{    opacity: 0, y: -6, scale: 0.97, filter: 'blur(2px)' }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            {vibe.desc}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
