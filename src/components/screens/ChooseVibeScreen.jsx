import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import GlassButton from '../GlassButton'

// ── Vibe definitions ──────────────────────────────────────────────────────────
// palette maps to ORB_PALETTES index; bg is the background tint when selected
const VIBES = [
  { id: 'coral',    label: 'Coral & Warm',         desc: 'Vibrant, warm energy. Bold personality, inviting aesthetic.',       palette: 6, bg: '#FDE8EC' },
  { id: 'lavender', label: 'Lavender & Dreamy',     desc: 'Soft, ethereal, and visionary. Perfect for creative thinkers.',     palette: 1, bg: '#EDE8FF' },
  { id: 'emerald',  label: 'Dark Green & Editorial', desc: 'Lush and editorial. New aesthetic, multi-colored earth gradient.', palette: 7, bg: '#E6F5EE' },
  { id: 'navy',     label: 'Navy & Moody',           desc: 'Deep, focused, and sophisticated. Minimalist and powerful.',        palette: 8, bg: '#E8EAF5' },
  { id: 'gold',     label: 'Golden & Ethereal',      desc: 'Warm premium light. Elevated and timeless.',                        palette: 5, bg: '#FFF3E0' },
]

// Diamond cluster — 4 main vibes positioned non-overlapping (noGlow so they don't bleed)
// Container is 340 × 440 px. Positions are top-left of each orb div.
const CLUSTER = [
  { id: 'coral',    size: 148, top:   0, left:  96, palette: 6 },  // top-centre
  { id: 'lavender', size: 118, top: 155, left:   0, palette: 1 },  // mid-left
  { id: 'emerald',  size: 118, top: 155, left: 222, palette: 7 },  // mid-right
  { id: 'navy',     size: 148, top: 292, left:  96, palette: 8 },  // bottom-centre
]

export default function ChooseVibeScreen({ onSelect }) {
  const [selected, setSelected] = useState('coral')
  const currentVibe = VIBES.find(v => v.id === selected)

  return (
    <motion.div
      className="font-sora min-h-screen overflow-x-hidden relative"
      animate={{ backgroundColor: currentVibe.bg }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {/* ── NavBar ── */}
      <header className="bg-white/50 backdrop-blur-xl border-b border-on-surface/10 sticky top-0 z-50 h-20">
        <div className="flex justify-between items-center px-16 w-full max-w-[1200px] mx-auto h-full">
          <div className="text-2xl font-semibold tracking-tight text-on-surface">FOLIO.</div>
          <div className="flex items-center gap-8">
            <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">About</a>
            <GlassButton className="px-6 py-3 text-sm">Log In</GlassButton>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-5 md:px-16 py-16">
        {/* Heading */}
        <motion.div className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-semibold text-on-surface tracking-tight">
            Choose your vibe.
          </h1>
        </motion.div>

        {/* ── 3-column layout ── */}
        <div className="grid grid-cols-[1fr_340px_1fr] gap-8 items-center max-w-[900px] mx-auto">

          {/* Left labels — vibes 1, 2, 3 */}
          <div className="flex flex-col gap-10">
            {VIBES.slice(0, 3).map((v, i) => (
              <VibeLabel key={v.id} vibe={v} isSelected={selected === v.id} onSelect={setSelected} delay={i * 0.08} align="right" />
            ))}
          </div>

          {/* Centre orb cluster */}
          <div className="flex flex-col items-center gap-8">
            {/* Diamond */}
            <div className="relative" style={{ width: 340, height: 440 }}>
              {CLUSTER.map((o) => (
                <motion.div
                  key={o.id}
                  className="absolute cursor-pointer"
                  style={{ top: o.top, left: o.left, width: o.size, height: o.size }}
                  animate={{
                    scale: selected === o.id ? 1.12 : 1,
                    filter: selected === o.id ? 'brightness(1.08)' : 'brightness(0.88)',
                  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  onClick={() => setSelected(o.id)}
                >
                  {/* Selection ring */}
                  <AnimatePresence>
                    {selected === o.id && (
                      <motion.div
                        className="absolute rounded-full border-2 border-on-surface/30"
                        style={{ inset: -8 }}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.35 }}
                      />
                    )}
                  </AnimatePresence>

                  <OrbComponent
                    size={o.size}
                    paletteIndex={o.palette}
                    hasEyes
                    noGlow
                    floatDuration={6 + o.size * 0.02}
                    morphDuration={8 + o.size * 0.02}
                    shiftDuration={5 + o.size * 0.015}
                    opacity={selected === o.id ? 1 : 0.75}
                  />
                </motion.div>
              ))}
            </div>

            {/* Select button */}
            <GlassButton onClick={() => onSelect(selected)} className="px-14 py-4 tracking-widest text-sm">
              Select
            </GlassButton>
          </div>

          {/* Right labels — vibes 3, 4, 5 */}
          <div className="flex flex-col gap-10">
            {VIBES.slice(2, 5).map((v, i) => (
              <VibeLabel key={v.id} vibe={v} isSelected={selected === v.id} onSelect={setSelected} delay={i * 0.08} align="left" />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-on-surface/5 w-full mt-16" style={{ background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(12px)' }}>
        <div className="flex flex-col md:flex-row justify-between items-center px-16 py-10 w-full max-w-[1200px] mx-auto gap-6">
          <div className="text-2xl font-semibold text-on-surface tracking-tight">FOLIO.</div>
          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy', 'Terms', 'Community', 'Guidelines'].map(l => (
              <a key={l} className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#">{l}</a>
            ))}
          </div>
          <div className="text-sm font-light text-on-surface-variant opacity-60">2024 FOLIO. All rights reserved.</div>
        </div>
      </footer>
    </motion.div>
  )
}

// ── Vibe label ────────────────────────────────────────────────────────────────
function VibeLabel({ vibe, isSelected, onSelect, delay = 0, align = 'left' }) {
  return (
    <motion.div
      className={`cursor-pointer group ${align === 'right' ? 'text-right' : 'text-left'}`}
      initial={{ opacity: 0, x: align === 'right' ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      onClick={() => onSelect(vibe.id)}
    >
      <h3 className={`font-semibold text-base transition-colors leading-tight ${isSelected ? 'text-primary' : 'text-on-surface/70 group-hover:text-on-surface'}`}>
        {vibe.label}
      </h3>
      <p className={`text-xs font-light leading-relaxed mt-1 transition-opacity max-w-[180px] ${align === 'right' ? 'ml-auto' : ''} ${isSelected ? 'text-on-surface-variant opacity-100' : 'text-on-surface-variant opacity-60 group-hover:opacity-80'}`}>
        {vibe.desc}
      </p>
    </motion.div>
  )
}
