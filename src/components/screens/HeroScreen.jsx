import { motion } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import GlassButton from '../GlassButton'
import { useScrollMotion, useParallaxOrb } from '../../hooks/useScrollMotion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut', delay },
})

const letterReveal = (delay = 0) => ({
  initial: { opacity: 0, y: 50, rotateX: -90 },
  animate: { opacity: 1, y: 0, rotateX: 0 },
  transition: {
    duration: 0.8,
    ease: 'easeOut',
    delay,
    type: "spring",
    stiffness: 100
  },
})

const wordStagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

export default function HeroScreen({ onBuildNow }) {
  return (
    <div className="bg-background font-sora overflow-x-hidden min-h-screen">

      {/* ── NavBar ── */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 h-20 flex justify-between items-center px-5 md:px-16 max-w-[1200px] mx-auto w-full rounded-b-xl">
        <div className="text-2xl font-semibold tracking-tighter text-on-surface">FOLIO.</div>
        <div className="flex items-center gap-8">
          <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">About</a>
          <GlassButton onClick={onBuildNow} className="px-6 py-2.5 text-sm">Log In</GlassButton>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <main className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-5 md:px-16 overflow-hidden">
        <div className="max-w-[1200px] w-full text-center space-y-8 relative z-10">

          <motion.div
            variants={wordStagger}
            initial="initial"
            animate="animate"
            className="text-5xl md:text-7xl font-semibold text-primary leading-[1.1] tracking-tight text-center"
          >
            <div className="text-center">
              {['Your', 'portfolio'].map((word, i) => (
                <span key={word} className="inline-block mr-6">
                  {word.split('').map((letter, j) => (
                    <motion.span
                      key={j}
                      variants={letterReveal(i * 0.1 + j * 0.03)}
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <span className="mr-4">
                {'in'.split('').map((letter, j) => (
                  <motion.span
                    key={j}
                    variants={letterReveal(0.3 + j * 0.03)}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
              <motion.span
                variants={letterReveal(0.5)}
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontWeight: 400 }}
                className="inline-block"
              >
                minutes.
              </motion.span>
            </div>
          </motion.div>

          <motion.div className="flex justify-center pt-2 relative z-20" {...fadeUp(0.25)}>
            <GlassButton onClick={onBuildNow} className="px-10 py-4 text-lg">
              Build Now
            </GlassButton>
          </motion.div>

          {/* ── Hero orb — largest, most dramatic ── */}
          <motion.div
            className="relative flex justify-center items-center mt-12"
            style={{ height: 560 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
          >
            {/* Outer coral halo */}
            <motion.div
              ref={useParallaxOrb({ distance: -50, drift: -10, scrub: 3 })}
              className="absolute rounded-full pointer-events-none" style={{
                width: 600, height: 600,
                background: 'radial-gradient(circle, rgba(130,60,245,0.15) 0%, rgba(255,70,125,0.08) 55%, transparent 72%)',
                filter: 'blur(80px)',
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            />
            {/* Mid peach counter-pulse */}
            <motion.div
              ref={useParallaxOrb({ distance: -30, drift: 15, scrub: 2 })}
              className="absolute rounded-full pointer-events-none" style={{
                width: 450, height: 450,
                background: 'radial-gradient(circle at 55% 58%, rgba(255,145,95,0.18) 0%, rgba(255,70,125,0.10) 52%, transparent 72%)',
                filter: 'blur(50px)',
              }}
              animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.6, 0.4] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            />

            {/* Glass sphere hero orb — vivid palette 9, fast color cycle */}
            <motion.div
              ref={useParallaxOrb({ distance: -80, drift: 25, scaleRange: 0.7, rotation: 8 })}
              animate={{ scale: [1, 1.06, 0.98, 1.03, 1] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
            >
              <OrbComponent
                size={440}
                paletteIndex={9}
                floatDuration={8}
                morphDuration={5}
                shiftDuration={4}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a href="#find-vibe"
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-on-surface-variant/40 hover:text-primary transition-colors"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </main>

      {/* ── Find Your Vibe Section ── */}
      <section className="bg-surface py-24 relative overflow-hidden" id="find-vibe">
        <div className="max-w-[1200px] mx-auto px-5 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">

          <motion.div className="space-y-12"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-semibold text-primary tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {'Find your vibe.'.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  className="inline-block"
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </motion.h2>
            <div className="space-y-8">
              {[
                { color: 'bg-secondary', text: 'Chat with FOLI, our Gemini AI. It learns your name, your projects, and what makes your work yours.' },
                { color: null, hex: '#FF6B8A', text: 'Pick your visual identity from four orb characters. Each one carries a distinct aesthetic and mood.' },
                { color: 'bg-primary', text: 'Your portfolio goes live instantly, shareable via QR code at any networking event or conference.' },
              ].map(({ color, hex, text }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-2.5 w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: hex || undefined }}
                    {...(!hex ? { className: `mt-2.5 w-2 h-2 rounded-full flex-shrink-0 ${color}` } : {})}
                  />
                  <p className="text-xl font-light text-on-surface-variant leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Orb cluster */}
          <motion.div className="relative h-[500px] flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div ref={useParallaxOrb({ distance: -60, drift: -15, scrub: 1.5 })}>
              <OrbComponent size={220} paletteIndex={1} hasEyes floatDuration={8} morphDuration={10} shiftDuration={6} className="z-20 relative" />
            </motion.div>

            <motion.div ref={useParallaxOrb({ distance: -40, drift: 10, scrub: 2 })} className="absolute top-8 right-12 z-10">
              <OrbComponent size={96} paletteIndex={2} hasEyes floatDuration={12} morphDuration={13} shiftDuration={5} />
            </motion.div>

            <motion.div ref={useParallaxOrb({ distance: -80, drift: -20, scrub: 1 })} className="absolute -top-4 -left-4 z-10">
              <OrbComponent size={128} paletteIndex={3} hasEyes floatDuration={15} morphDuration={11} shiftDuration={7} />
            </motion.div>

            <motion.div ref={useParallaxOrb({ distance: -30, drift: 25, scrub: 2.5 })} className="absolute bottom-12 right-24 z-10">
              <OrbComponent size={64} paletteIndex={4} floatDuration={9} morphDuration={8} shiftDuration={4} />
            </motion.div>

            <motion.div ref={useParallaxOrb({ distance: -20, drift: 5, scrub: 3 })} className="absolute bottom-4 left-32 z-10">
              <OrbComponent size={48} paletteIndex={5} floatDuration={11} morphDuration={9} shiftDuration={3} />
            </motion.div>

            <div className="absolute inset-0 -z-10 rounded-full" style={{ background: 'rgba(255,255,255,0.3)', filter: 'blur(100px)' }} />
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-on-surface/5 w-full" style={{ background: 'rgba(255,255,255,0.4)' }}>
        <div className="flex flex-col md:flex-row justify-between items-center px-16 py-12 w-full max-w-[1200px] mx-auto gap-8">
          <div className="text-2xl font-semibold text-primary tracking-tighter">FOLIO.</div>
          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy', 'Terms', 'Community', 'Guidelines'].map(l => (
              <a key={l} className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">{l}</a>
            ))}
          </div>
          <div className="text-xs font-medium text-on-surface-variant opacity-40">2024 FOLIO. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
