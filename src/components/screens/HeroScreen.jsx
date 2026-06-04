import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import HeroOrb from '../HeroOrb'
import GlassButton from '../GlassButton'
import { useParallaxOrb } from '../../hooks/useScrollMotion'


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
  // ── Orb parallax springs ──
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const orbX = useSpring(mouseX, { stiffness: 55, damping: 22 })
  const orbY = useSpring(mouseY, { stiffness: 55, damping: 22 })
  const rotateX = useTransform(orbY, [-60, 60], [7, -7])
  const rotateY = useTransform(orbX, [-60, 60], [-7, 7])


  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - rect.left - rect.width  / 2
    const dy = e.clientY - rect.top  - rect.height / 2
    mouseX.set(dx * 0.08)
    mouseY.set(dy * 0.08)
  }
  const handleHeroMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className="bg-background font-sora overflow-x-hidden min-h-screen">

      {/* ── NavBar ── */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 h-20 flex justify-between items-center px-5 md:px-16 max-w-[1200px] mx-auto w-full rounded-b-xl">
        <img src="/folio-logo.png" alt="FOLIO" className="h-9 w-auto" />
        <div className="hidden md:flex items-center gap-8">
          <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">How it works</a>
          <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">Templates</a>
          <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">Examples</a>
        </div>
        <div className="flex items-center gap-4">
          <a className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">Log in</a>
          <button
            onClick={onBuildNow}
            className="px-5 py-2.5 text-sm font-semibold text-white rounded-full hover:opacity-90 transition-opacity"
            style={{ background: '#0D0D2B' }}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <main
        className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-5 md:px-16 overflow-hidden"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="max-w-[1200px] w-full text-center space-y-8 relative z-10">

          {/* Eyebrow */}
          <motion.p
            className="text-xs font-semibold tracking-[0.2em] uppercase text-on-surface-variant/60"
            {...fadeUp(0)}
          >
            Build your portfolio
          </motion.p>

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
                width: 620, height: 620,
                background: 'radial-gradient(circle, rgba(110,55,235,0.20) 0%, rgba(148,98,255,0.10) 52%, transparent 72%)',
                filter: 'blur(90px)',
              }}
              animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            />
            {/* Mid lavender counter-pulse */}
            <motion.div
              ref={useParallaxOrb({ distance: -30, drift: 15, scrub: 2 })}
              className="absolute rounded-full pointer-events-none" style={{
                width: 460, height: 460,
                background: 'radial-gradient(circle at 55% 58%, rgba(178,138,255,0.22) 0%, rgba(110,55,235,0.12) 52%, transparent 72%)',
                filter: 'blur(55px)',
              }}
              animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.65, 0.4] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            />

            {/* Hyperrealistic glass orb — Three.js, parallax-wrapped */}
            <motion.div
              ref={useParallaxOrb({ distance: -80, drift: 25, scaleRange: 0.7, rotation: 8 })}
              style={{ x: orbX, y: orbY, rotateX, rotateY, perspective: 1200, position: 'relative', width: 440, height: 440 }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="cursor-pointer"
            >
              <HeroOrb size={440} />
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
                { color: null, hex: '#FF6B8A', text: 'Pick your visual identity from five orb characters. Each one carries a distinct aesthetic and mood.' },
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

      {/* ── Steps Section ── */}
      <section className="py-24 px-5 md:px-16">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-semibold text-primary tracking-tight text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            From idea to portfolio in four steps.
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Tell FOLIO about yourself', desc: 'Answer a few quick questions about who you are and what you have built.', palette: 3, color: 'rgba(150,100,255,1)' },
              { step: '02', title: 'Upload your projects', desc: 'Add images, titles and descriptions for up to five of your best work.', palette: 2, color: 'rgba(255,100,140,1)' },
              { step: '03', title: 'Pick your vibe', desc: 'Choose from five aesthetic personalities. Your portfolio adapts to match.', palette: 6, color: 'rgba(255,65,110,1)' },
              { step: '04', title: 'Share Instantly', desc: 'Get a live link and QR code ready to show at conferences and events.', palette: 8, color: 'rgba(30,50,120,1)' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 flex flex-col gap-3 border border-white/60"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(130,60,245,0.12)' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1, hover: { type: 'spring', stiffness: 300, damping: 22 } }}
              >
                <OrbComponent size={80} paletteIndex={s.palette} hasEyes noGlow floatDuration={6} morphDuration={8} shiftDuration={5} />
                <p className="text-xs font-semibold" style={{ color: s.color }}>Step {s.step}.</p>
                <h3 className="text-base font-semibold text-on-surface leading-snug">{s.title}</h3>
                <p className="text-sm font-light text-on-surface-variant leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Five Vibes Section ── */}
      <section className="py-24 px-5 md:px-16">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-semibold text-primary tracking-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Five vibes. Endless possibilities.
          </motion.h2>
          <motion.p
            className="text-base font-light text-on-surface-variant mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            Pick the aesthetic that feels most like you.
          </motion.p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
            {[
              { label: 'Moody and Editorial', desc: 'Dark, confident, minimal.', palette: 8 },
              { label: 'Dreamy and Soft', desc: 'Airy, creative, warm.', palette: 1 },
              { label: 'Bold and Warm', desc: 'Energetic, vivid, expressive.', palette: 6 },
              { label: 'Clean and Fresh', desc: 'Bright, open, professional.', palette: 0 },
              { label: 'Golden and Ethereal', desc: 'Warm amber, luxe, refined.', palette: 5 },
            ].map((v, i) => (
              <motion.div
                key={v.label}
                className="flex flex-col items-center gap-5 cursor-pointer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover="hovered"
                transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
              >
                <motion.div
                  variants={{ hovered: { scale: 1.08, y: -6 } }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <OrbComponent size={155} paletteIndex={v.palette} hasEyes floatDuration={7 + i} morphDuration={9} shiftDuration={6} />
                </motion.div>
                <div>
                  <motion.p
                    className="font-semibold text-on-surface text-sm"
                    variants={{ hovered: { color: '#7C3AED' } }}
                    transition={{ duration: 0.2 }}
                  >{v.label}</motion.p>
                  <p className="font-light text-on-surface-variant text-xs mt-1">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            <button
              onClick={onBuildNow}
              className="px-8 py-3.5 text-sm font-semibold text-white rounded-full hover:opacity-90 transition-opacity"
              style={{ background: '#0D0D2B' }}
            >
              Find your vibe now
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials Section ── */}
      <section className="py-24 px-5 md:px-16">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-semibold text-primary tracking-tight text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Students love FOLIO.
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: '"I built my entire portfolio in under ten minutes before a hackathon. Three people scanned my QR code that same evening."', name: 'Priya S.', role: 'Computer Science, UCL', avatar: '/avatar-priya.png' },
              { quote: '"I had been putting off making a portfolio for two years. FOLIO made it feel effortless. The vibe picker is genuinely fun."', name: 'Marcus T.', role: 'Design, Edinburgh', avatar: '/avatar-marcus.png' },
              { quote: '"Every recruiter I spoke to at the careers fair asked how I made my portfolio. FOLIO does things I would not know how to code myself."', name: 'Aiko R.', role: 'Product Management, LSE', avatar: '/avatar-aiko.png' },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 flex flex-col gap-6 border border-white/60"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6, boxShadow: '0 24px 64px rgba(130,60,245,0.10)' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover object-top flex-shrink-0"
                  style={{ background: '#f3f0ff' }}
                />
                <p className="text-base font-light text-on-surface leading-relaxed flex-1">{t.quote}</p>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{t.name}</p>
                  <p className="text-xs font-light text-on-surface-variant mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-on-surface/5 w-full" style={{ background: 'rgba(255,255,255,0.4)' }}>
        <div className="flex flex-col md:flex-row justify-between items-center px-16 py-12 w-full max-w-[1200px] mx-auto gap-8">
          <img src="/folio-logo.png" alt="FOLIO" className="h-8 w-auto opacity-70" />
          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy', 'Terms', 'Community', 'Guidelines'].map(l => (
              <a key={l} className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">{l}</a>
            ))}
          </div>
          <div className="text-xs font-medium text-on-surface-variant opacity-40">2026 FOLIO. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
