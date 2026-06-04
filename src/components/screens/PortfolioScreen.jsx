import { motion } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import { useScrollMotion } from '../../hooks/useScrollMotion'

// Mirrors the theme objects in ChooseVibeScreen — single source of truth kept
// here since PortfolioScreen is the consumer; ChooseVibeScreen is the picker.
const VIBE_THEMES = {
  coral: {
    dark: false, palette: 6,
    bg: '#FFF0F3', text: '#2D0F18', subtext: '#9B5060', accent: '#FF4D6D',
    navBg: 'rgba(255,240,243,0.88)', navBorder: 'rgba(255,77,109,0.14)',
    cardBg: 'rgba(255,255,255,0.88)', cardBorder: 'rgba(255,77,109,0.08)',
    btnBg: '#FF4D6D', btnText: '#fff',
    gradA: 'linear-gradient(-45deg,#ff6b8a,#ff9a9e,#fda085,#f6d365)',
    gradB: 'linear-gradient(-45deg,#fd79a8,#e17055,#fdcb6e,#e84393)',
  },
  lavender: {
    dark: false, palette: 1,
    bg: '#F0EAFF', text: '#1A0E40', subtext: '#6248A8', accent: '#8B5CF6',
    navBg: 'rgba(240,234,255,0.88)', navBorder: 'rgba(139,92,246,0.14)',
    cardBg: 'rgba(255,255,255,0.85)', cardBorder: 'rgba(139,92,246,0.08)',
    btnBg: '#8B5CF6', btnText: '#fff',
    gradA: 'linear-gradient(-45deg,#667eea,#764ba2,#a855f7,#c084fc)',
    gradB: 'linear-gradient(-45deg,#b8c6db,#f5f7fa,#c471ed,#7c3aed)',
  },
  emerald: {
    dark: true, palette: 7,
    bg: '#0C1E14', text: '#E6F4EA', subtext: '#7AB890', accent: '#3ECF6B',
    navBg: 'rgba(12,30,20,0.92)', navBorder: 'rgba(62,207,107,0.16)',
    cardBg: 'rgba(255,255,255,0.05)', cardBorder: 'rgba(62,207,107,0.12)',
    btnBg: '#3ECF6B', btnText: '#0C1E14',
    gradA: 'linear-gradient(-45deg,#11998e,#38ef7d,#0ea5e9,#22c55e)',
    gradB: 'linear-gradient(-45deg,#134e5e,#71b280,#43cea2,#185a9d)',
  },
  navy: {
    dark: true, palette: 8,
    bg: '#07091E', text: '#E8EAF8', subtext: '#8890CC', accent: '#6374E0',
    navBg: 'rgba(7,9,30,0.92)', navBorder: 'rgba(99,116,224,0.16)',
    cardBg: 'rgba(255,255,255,0.04)', cardBorder: 'rgba(99,116,224,0.12)',
    btnBg: '#6374E0', btnText: '#fff',
    gradA: 'linear-gradient(-45deg,#0f0c29,#302b63,#24243e,#6374e0)',
    gradB: 'linear-gradient(-45deg,#141e30,#243b55,#4facfe,#00f2fe)',
  },
  gold: {
    dark: false, palette: 5,
    bg: '#FFF8EE', text: '#2A1600', subtext: '#7A500E', accent: '#D97706',
    navBg: 'rgba(255,248,238,0.88)', navBorder: 'rgba(217,119,6,0.14)',
    cardBg: 'rgba(255,255,255,0.88)', cardBorder: 'rgba(217,119,6,0.08)',
    btnBg: '#D97706', btnText: '#fff',
    gradA: 'linear-gradient(-45deg,#f7971e,#ffd200,#f953c6,#b91d73)',
    gradB: 'linear-gradient(-45deg,#d4a017,#f7971e,#ffd200,#e8a020)',
  },
}

const DEFAULT_THEME = VIBE_THEMES.lavender

const SKILLS = ['UX / UI DESIGN', 'INTERACTION DESIGN', 'TYPOGRAPHY', 'BRANDING']

const cardVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.1 } }),
}

// ── Step label row (spans full grid width) ────────────────────────────────────
function StepLabel({ n, title, theme }) {
  return (
    <div className="md:col-span-2 flex items-center gap-4 pt-2">
      <span
        className="text-[10px] font-bold tracking-[0.28em] uppercase flex-shrink-0"
        style={{ color: theme.accent }}
      >
        {String(n).padStart(2, '0')} / {title}
      </span>
      <div className="flex-1 h-px" style={{ background: theme.text, opacity: 0.12 }} />
    </div>
  )
}

export default function PortfolioScreen({ userName = 'AUDREY', uploadedProjects = [], vibe }) {
  const theme = (vibe && VIBE_THEMES[vibe.id]) || DEFAULT_THEME

  const displayName = userName ? userName.toUpperCase() : 'AUDREY'
  const proj1 = uploadedProjects[0] || {}
  const proj2 = uploadedProjects[1] || {}

  const card = {
    background: theme.cardBg,
    borderRadius: '20px',
    border: `1px solid ${theme.cardBorder}`,
    boxShadow: theme.dark
      ? '0 4px 24px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.05)'
      : '0 4px 20px rgba(0,0,0,0.06)',
  }

  return (
    <motion.div
      className="font-sora min-h-screen overflow-x-hidden"
      style={{ backgroundColor: theme.bg }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* NavBar */}
      <header
        className="backdrop-blur-xl border-b sticky top-0 z-50 h-20"
        style={{ backgroundColor: theme.navBg, borderColor: theme.navBorder }}
      >
        <nav className="flex justify-between items-center px-6 md:px-16 w-full max-w-[1200px] mx-auto h-full">
          <img
            src="/folio-logo.png"
            alt="FOLIO"
            className="h-9 w-auto"
            style={{ filter: theme.dark ? 'invert(1)' : 'none' }}
          />
          <span
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: theme.subtext }}
          >
            Your Portfolio
          </span>
        </nav>
      </header>

      {/* Bento Grid */}
      <div className="flex items-center justify-center py-12 px-6">
        <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* ── 01 / Intro ── */}
          <StepLabel n={1} title="Intro" theme={theme} />

          <motion.header
            custom={0} variants={cardVariants} initial="hidden" animate="visible"
            className="md:col-span-2 p-10 flex flex-col md:flex-row items-center md:items-start gap-8"
            style={card}
          >
            <OrbComponent
              size={96} paletteIndex={theme.palette}
              hasEyes floatDuration={8} morphDuration={10} shiftDuration={6}
              className="flex-shrink-0"
            />
            <div className="flex flex-col gap-3 text-center md:text-left">
              <h1
                className="text-4xl font-semibold tracking-tight"
                style={{ color: theme.text }}
              >
                {displayName}
              </h1>
              <p
                className="text-lg font-light leading-relaxed max-w-2xl"
                style={{ color: theme.subtext }}
              >
                Multi-disciplinary interaction design student. Crafting immersive digital experiences through web and emotion.
              </p>
            </div>
          </motion.header>

          {/* ── 02 / Work ── */}
          <StepLabel n={2} title="Work" theme={theme} />

          {/* Project 1 */}
          <motion.div
            custom={1} variants={cardVariants} initial="hidden" animate="visible"
            className="p-6 flex flex-col gap-4 cursor-pointer"
            style={card}
            whileHover={{ y: -6, boxShadow: theme.dark ? '0 20px 48px rgba(0,0,0,0.5)' : '0 20px 48px rgba(0,0,0,0.10)' }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            ref={useScrollMotion({ animation: { y: -20, opacity: 1, rotateY: 2 }, start: 'top 80%', end: 'top 30%', scrub: 1 })}
          >
            <ProjectImage src={proj1.imageUrl} gradient={theme.gradA} />
            <div className="px-2 pb-2">
              <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: theme.accent }}>Project 01</p>
              <h3 className="text-xl font-semibold" style={{ color: theme.text }}>{proj1.title || 'Project 1'}</h3>
              {proj1.description && <p className="text-sm font-light mt-1" style={{ color: theme.subtext }}>{proj1.description}</p>}
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div
            custom={2} variants={cardVariants} initial="hidden" animate="visible"
            className="p-6 flex flex-col gap-4"
            style={card}
            whileHover={{ y: -6, boxShadow: theme.dark ? '0 20px 48px rgba(0,0,0,0.5)' : '0 20px 48px rgba(0,0,0,0.10)' }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <ProjectImage src={proj2.imageUrl} gradient={theme.gradB} />
            <div className="px-2 pb-2">
              <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: theme.accent }}>Project 02</p>
              <h3 className="text-xl font-semibold" style={{ color: theme.text }}>{proj2.title || 'Project 2'}</h3>
              {proj2.description && <p className="text-sm font-light mt-1" style={{ color: theme.subtext }}>{proj2.description}</p>}
            </div>
          </motion.div>

          {/* ── 03 / Connect ── */}
          <StepLabel n={3} title="Connect" theme={theme} />

          {/* Say Hello */}
          <motion.div
            custom={3} variants={cardVariants} initial="hidden" animate="visible"
            className="p-8 flex flex-col justify-between"
            style={card}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <div>
              <h4 className="text-2xl font-semibold mb-2" style={{ color: theme.text }}>Say Hello</h4>
              <p className="text-sm font-light" style={{ color: theme.subtext }}>{(userName || 'you').toLowerCase()}@folio.com</p>
            </div>
            <div className="flex gap-4 mt-8">
              <SocialIcon theme={theme} path="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.309.975.975 1.247 2.242 1.309 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.309 3.608-.975.975-2.242 1.247-3.608 1.309-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.309-.975-.975-1.247-2.242-1.309-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.334-2.633 1.309-3.608.975-.975 2.242-1.247 3.608-1.309 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.635.074-2.753.334-3.73 1.31-.976.977-1.236 2.095-1.31 3.73-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.074 1.635.334 2.753 1.31 3.73.977.976 2.095 1.236 3.73 1.31 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.635-.074 2.753-.334 3.73-1.31.976-.977 1.236-2.095 1.31-3.73.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.074-1.635-.334-2.753-1.31-3.73-.977-.976-2.095-1.236-3.73-1.31-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              <SocialIcon theme={theme} path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              <SocialIcon theme={theme} path="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            custom={4} variants={cardVariants} initial="hidden" animate="visible"
            className="p-8 flex flex-col"
            style={card}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="text-2xl font-semibold mb-6" style={{ color: theme.text }}>Skills</h4>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  className="px-5 py-2 text-[10px] font-bold rounded-full tracking-wider"
                  style={{ background: theme.btnBg, color: theme.btnText }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer */}
      <footer
        className="border-t backdrop-blur-sm mt-4"
        style={{ backgroundColor: theme.navBg, borderColor: theme.navBorder }}
      >
        <div className="flex justify-between items-center px-6 md:px-16 py-8 w-full max-w-[1200px] mx-auto">
          <img
            src="/folio-logo.png" alt="FOLIO" className="h-7 w-auto opacity-60"
            style={{ filter: theme.dark ? 'invert(1)' : 'none' }}
          />
          <p className="text-xs font-light opacity-40" style={{ color: theme.subtext }}>
            2026 FOLIO. All rights reserved.
          </p>
        </div>
      </footer>
    </motion.div>
  )
}

function ProjectImage({ src, gradient }) {
  if (src) {
    return (
      <div className="w-full rounded-xl overflow-hidden" style={{ aspectRatio: '16/8' }}>
        <img src={src} className="w-full h-full object-cover" alt="Project" />
      </div>
    )
  }
  return (
    <motion.div
      className="w-full rounded-xl overflow-hidden"
      style={{ aspectRatio: '16/8', background: gradient, backgroundSize: '400% 400%' }}
      animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
    />
  )
}

function SocialIcon({ path, theme }) {
  return (
    <a className="transition-opacity hover:opacity-100 opacity-60 cursor-pointer" href="#">
      {/* viewBox has 0.5px padding on each side so edge-touching paths never clip */}
      <svg className="w-6 h-6" fill="currentColor" viewBox="-0.5 -0.5 25 25" style={{ color: theme.text, overflow: 'visible' }}>
        <path d={path} />
      </svg>
    </a>
  )
}
