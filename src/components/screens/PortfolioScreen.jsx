import { motion } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import { useScrollMotion } from '../../hooks/useScrollMotion'

const SKILLS = ['UDUX DESN', 'INTERACTION DESIGN', 'PHOTOTYPO', 'BRANDING']

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.1 },
  }),
}


const bentoCard = {
  background: 'white',
  borderRadius: '20px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
}

const fluidGradient = {
  background: 'linear-gradient(-45deg, #0F1123, #674bb5, #ff7e5f, #feb47b)',
  backgroundSize: '400% 400%',
}

export default function PortfolioScreen({ userName = 'AUDREY' }) {
  const displayName = userName ? userName.toUpperCase() : 'AUDREY'
  return (
    <motion.div
      className="bg-background font-sora min-h-screen flex items-center justify-center py-12 px-6 overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Bento Grid */}
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Header Card — full width */}
        <motion.header
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="md:col-span-2 p-10 flex flex-col md:flex-row items-center md:items-start gap-8"
          style={bentoCard}
        >
          {/* Animated Profile Orb */}
          <OrbComponent
            size={96}
            paletteIndex={1}
            hasEyes
            floatDuration={8}
            morphDuration={10}
            shiftDuration={6}
            className="flex-shrink-0"
          />

          <div className="flex flex-col gap-3 text-center md:text-left">
            <h1 className="text-4xl font-semibold tracking-tight text-on-surface">{displayName}</h1>
            <p className="text-lg font-light text-on-surface/70 leading-relaxed max-w-2xl">
              Multi-disciplinary interaction design student. Crafting immersive digital experiences through web and emotion.
            </p>
          </div>
        </motion.header>

        {/* Project 1 Card */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="p-6 flex flex-col gap-4 cursor-pointer group"
          style={bentoCard}
          whileHover={{
            scale: 1.05,
            rotateX: 5,
            rotateY: -5,
            y: -8,
            transition: { duration: 0.3, ease: 'easeOut' }
          }}
          ref={useScrollMotion({
            animation: { y: -20, opacity: 1, rotateY: 2 },
            start: "top 80%",
            end: "top 30%",
            scrub: 1
          })}
        >
          <AnimatedGradientBlock delay={0} />
          <div className="px-2 pb-2">
            <h3 className="text-xl font-semibold text-on-surface">Aura: Interactive</h3>
            <p className="text-[11px] font-bold tracking-widest uppercase opacity-40 mb-2">PROJECT 1</p>
            <p className="text-sm font-light text-on-surface/70">One-line description in Sora Light, Sora Semibold</p>
          </div>
        </motion.div>

        {/* Project 2 Card */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="p-6 flex flex-col gap-4 cursor-pointer group"
          style={bentoCard}
          whileHover={{
            scale: 1.05,
            rotateX: 5,
            rotateY: -5,
            y: -8,
            transition: { duration: 0.3, ease: 'easeOut' }
          }}
          ref={useScrollMotion({
            animation: { y: -15, opacity: 1, rotateY: -2 },
            start: "top 80%",
            end: "top 30%",
            scrub: 1
          })}
        >
          <AnimatedGradientBlock delay={-5} />
          <div className="px-2 pb-2">
            <h3 className="text-xl font-semibold text-on-surface">Coral | Digital Identity</h3>
            <p className="text-[11px] font-bold tracking-widest uppercase opacity-40 mb-2">PROJECT 2</p>
            <p className="text-sm font-light text-on-surface/70">One-line description in Sora Light, Sora Semibold</p>
          </div>
        </motion.div>

        {/* Say Hello Card */}
        <motion.div
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="p-8 flex flex-col justify-between"
          style={bentoCard}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <div>
            <h4 className="text-2xl font-semibold text-on-surface mb-2">Say Hello</h4>
            <p className="text-sm font-light text-on-surface/70">Say Hello, Audrey@folio.com</p>
          </div>
          <div className="flex gap-4 mt-8">
            <SocialIcon path="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.309.975.975 1.247 2.242 1.309 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.309 3.608-.975.975-2.242 1.247-3.608 1.309-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.309-.975-.975-1.247-2.242-1.309-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.334-2.633 1.309-3.608.975-.975 2.242-1.247 3.608-1.309 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.635.074-2.753.334-3.73 1.31-.976.977-1.236 2.095-1.31 3.73-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.074 1.635.334 2.753 1.31 3.73.977.976 2.095 1.236 3.73 1.31 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.635-.074 2.753-.334 3.73-1.31.976-.977 1.236-2.095 1.31-3.73.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.074-1.635-.334-2.753-1.31-3.73-.977-.976-2.095-1.236-3.73-1.31-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            <SocialIcon path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            <SocialIcon path="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            <SocialIcon path="M22 17.607c-.449 4.195-2.912 4.39-5.441 4.393h-9.117c-2.531-.003-4.994-.199-5.443-4.393-.45-4.242 4.667-4.242 4.667-4.242.144 0 .167-.167.048-.262-1.512-1.205-2.613-3.211-2.613-5.232 0-3.176 2.046-5.871 5.399-5.871 3.355 0 5.401 2.695 5.401 5.871 0 2.021-1.1 4.027-2.613 5.232-.119.095-.096.262.048.262 0 0 5.115 0 4.664 4.242z" />
          </div>
        </motion.div>

        {/* Skills Card */}
        <motion.div
          custom={4}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="p-8 flex flex-col"
          style={bentoCard}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <h4 className="text-2xl font-semibold text-on-surface mb-6">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                className="px-5 py-2 text-white text-[10px] font-bold rounded-full tracking-wider"
                style={{ background: '#0D0D2B', fontFamily: 'Sora, sans-serif' }}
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
    </motion.div>
  )
}

function AnimatedGradientBlock({ delay = 0 }) {
  return (
    <motion.div
      className="w-full rounded-xl overflow-hidden"
      style={{ aspectRatio: '16/8', ...fluidGradient }}
      animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
      transition={{ duration: 15 + Math.abs(delay), repeat: Infinity, ease: 'linear', delay }}
    />
  )
}

function SocialIcon({ path }) {
  return (
    <a className="text-on-surface/80 hover:text-on-surface transition-colors cursor-pointer" href="#">
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </a>
  )
}
