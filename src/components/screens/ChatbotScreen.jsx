import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import OrbComponent from '../OrbComponent'
import GlassButton from '../GlassButton'

// ── Pulsing FOLI avatar — small glass orb, no glow (tight UI context) ────────
function FoliAvatar() {
  return (
    <motion.div
      className="flex-shrink-0"
      style={{ width: 38, height: 38 }}
      animate={{ scale: [0.9, 1.1, 0.9] }}
      transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
    >
      <OrbComponent size={38} paletteIndex={1} noGlow floatDuration={99} morphDuration={6} shiftDuration={4} opacity={1} />
    </motion.div>
  )
}

// ── Typing indicator — shown while FOLI is "thinking" ────────────────────────
function ThinkingBubble() {
  return (
    <motion.div
      className="flex gap-3 items-end"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.25 }}
    >
      <FoliAvatar />
      <div className="px-5 py-4 rounded-[18px] rounded-tl-sm flex items-center gap-1.5"
        style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        {[0, 0.18, 0.36].map((delay, i) => (
          <motion.span
            key={i}
            className="block w-2 h-2 rounded-full"
            style={{ background: '#c4b5fd' }}
            animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 0.9, delay, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  )
}

// ── Default project data (2 slots) ───────────────────────────────────────────
const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: '',
    description: '',
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    imageUrl: null,
  },
  {
    id: 2,
    title: '',
    description: '',
    gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
    imageUrl: null,
  },
]

// ── Scattered character orbs config ──────────────────────────────────────────
const CHAR_ORBS = [
  { side: 'left',  top: '22%',    left: '4%',   size: 82,  palette: 0, hasEyes: true,  float: 7,  morph: 9,  shift: 5 },
  { side: 'left',  bottom: '22%', left: '6%',   size: 124, palette: 3, hasEyes: true,  float: 9,  morph: 11, shift: 7 },
  { side: 'right', top: '18%',    right: '4%',  size: 98,  palette: 2, hasEyes: true,  float: 8,  morph: 10, shift: 5 },
  { side: 'right', bottom: '28%', right: '5%',  size: 58,  palette: 4, hasEyes: false, float: 6,  morph: 8,  shift: 4 },
  { side: 'right', bottom: '12%', right: '12%', size: 42,  palette: 5, hasEyes: false, float: 5,  morph: 7,  shift: 3 },
]

export default function ChatbotScreen({ onNext }) {
  const [messages, setMessages]     = useState([{
    id: 1, role: 'foli',
    text: "Hey, I am FOLI, powered by Gemini to build your portfolio in seconds. Let's start with the basics. What is your name?",
  }])
  const [input, setInput]           = useState('')
  const [step, setStep]             = useState(0)
  const [userName, setUserName]     = useState('')
  const [thinking, setThinking]     = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [uploadedProjects, setUploadedProjects] = useState([])
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMsg = (msg) => setMessages(prev => [...prev, { id: Date.now() + Math.random(), ...msg }])

  const handleSend = () => {
    if (!input.trim() || transitioning) return
    const text = input.trim()
    setInput('')
    addMsg({ role: 'user', text })

    if (step === 0) {
      const name = text
      setUserName(name)
      setThinking(true)
      setTimeout(() => {
        setThinking(false)
        addMsg({ role: 'foli', text: `Hi ${name}! Are you a student, a working professional, or something in between?` })
        setStep(1)
      }, 1900)
    } else if (step === 1) {
      setThinking(true)
      setTimeout(() => {
        setThinking(false)
        addMsg({ role: 'foli', text: "Got it! Now let's talk about your work. Upload images for your 2 projects and give each one a title and description.", showProjects: true })
        setStep(2)
      }, 2100)
    } else if (step === 3) {
      setThinking(true)
      setTimeout(() => {
        setThinking(false)
        addMsg({ role: 'foli', text: "Perfect. I have everything I need to build your portfolio. Let's find your vibe." })
        setStep(4)
        setTransitioning(true)
        setTimeout(() => onNext(userName, uploadedProjects), 1500)
      }, 1800)
    }
  }

  const handleContinue = (projects) => {
    if (step !== 2) return
    setUploadedProjects(projects)
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      addMsg({ role: 'foli', text: "Love your work! Last one. How would you describe your personal style in three words?" })
      setStep(3)
    }, 1700)
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleSend() }
  const showInput = step !== 2 && step !== 4

  return (
    <motion.div
      className="bg-background font-sora min-h-screen overflow-x-hidden relative"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Scattered character orbs (flanking the chat window) ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {CHAR_ORBS.map((o, i) => (
          <div key={i} className="absolute" style={{ top: o.top, bottom: o.bottom, left: o.left, right: o.right }}>
            <OrbComponent
              size={o.size} paletteIndex={o.palette} hasEyes={o.hasEyes}
              floatDuration={o.float} morphDuration={o.morph} shiftDuration={o.shift}
            />
          </div>
        ))}
      </div>

      {/* ── NavBar ── */}
      <header className="bg-surface/60 backdrop-blur-xl border-b border-on-surface/10 sticky top-0 z-50 h-20">
        <nav className="flex justify-center items-center px-16 w-full max-w-[1200px] mx-auto h-full">
          <img src="/folio-logo.png" alt="FOLIO" className="h-9 w-auto" />
        </nav>
      </header>

      {/* ── Main ── */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-16 py-16">
        <div className="relative min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center">
          <motion.div
            className="w-full max-w-[700px]"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="text-center mb-10">
              <h1 className="text-5xl font-semibold text-on-surface tracking-tight">
                Let's get to know you.
              </h1>
            </div>

            {/* Chat window */}
            <div className="glass rounded-2xl p-6 md:p-8 shadow-xl flex flex-col" style={{ minHeight: 460 }}>
              {/* Messages */}
              <div className="flex-grow space-y-5 mb-6 overflow-y-auto max-h-[420px] pr-1">
                <AnimatePresence initial={false}>
                  {messages.map(msg => (
                    <motion.div key={msg.id}
                      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      {msg.role === 'foli' ? (
                        <div className="flex gap-3 items-start">
                          <FoliAvatar />
                          <div className="p-4 max-w-[80%] text-sm leading-relaxed rounded-[18px] rounded-tl-sm text-on-surface"
                            style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', fontFamily: 'Sora, sans-serif' }}>
                            {msg.text}
                            {msg.showProjects && <ProjectSlots onContinue={handleContinue} />}
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-end">
                          <div className="p-4 max-w-[80%] text-sm leading-relaxed text-white rounded-[18px] rounded-tr-sm"
                            style={{ background: 'linear-gradient(135deg, #FF6B8A, #FFAB91)', fontFamily: 'Sora, sans-serif' }}>
                            {msg.text}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                  {thinking && <ThinkingBubble key="thinking" />}
                </AnimatePresence>
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <AnimatePresence>
                {showInput && (
                  <motion.div className="relative"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.3 }}
                  >
                    <input
                      className="w-full bg-white/80 border-none rounded-full h-14 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-secondary/40 text-sm font-light"
                      style={{ fontFamily: 'Sora, sans-serif' }}
                      placeholder={step === 0 ? 'Type your name...' : 'Type here...'}
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={handleKey}
                      disabled={transitioning}
                      autoFocus
                    />
                    <button onClick={handleSend} disabled={transitioning}
                      className="absolute right-2 top-2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95 disabled:opacity-40">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>
    </motion.div>
  )
}

// ── Interactive project upload slots ─────────────────────────────────────────
function ProjectSlots({ onContinue }) {
  const [done, setDone] = useState(false)
  const [projects, setProjects] = useState(DEFAULT_PROJECTS)
  const fileRefs = useRef([null, null])

  const handleImageUpload = (i, file) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setProjects(prev => prev.map((p, idx) => idx === i ? { ...p, imageUrl: url } : p))
  }

  const handleField = (i, field, value) => {
    setProjects(prev => prev.map((p, idx) => idx === i ? { ...p, [field]: value } : p))
  }

  const go = () => { if (!done) { setDone(true); onContinue(projects) } }

  return (
    <div className="mt-4 space-y-3">
      {projects.map((p, i) => (
        <motion.div key={p.id} className="bg-white/70 rounded-xl p-3 space-y-2"
          initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12 }}
        >
          {/* Clickable image upload area */}
          <motion.div
            className="w-full rounded-lg overflow-hidden cursor-pointer relative flex items-center justify-center group"
            style={{ height: 72, background: p.imageUrl ? 'transparent' : p.gradient }}
            onClick={() => !done && fileRefs.current[i]?.click()}
            whileHover={!done ? { opacity: 0.88 } : {}}
          >
            {p.imageUrl ? (
              <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
            ) : (
              <span className="text-white/85 text-[11px] font-medium select-none">
                + Upload image
              </span>
            )}
            <input
              ref={el => fileRefs.current[i] = el}
              type="file" accept="image/*" className="hidden"
              onChange={e => handleImageUpload(i, e.target.files[0])}
            />
          </motion.div>
          {/* Title */}
          <input
            className="w-full bg-white/60 rounded-lg px-3 py-1.5 text-xs font-semibold text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/40"
            style={{ fontFamily: 'Sora, sans-serif' }}
            placeholder="Project title"
            value={p.title}
            disabled={done}
            onChange={e => handleField(i, 'title', e.target.value)}
          />
          {/* Description */}
          <input
            className="w-full bg-white/60 rounded-lg px-3 py-1.5 text-xs font-light text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary/40"
            style={{ fontFamily: 'Sora, sans-serif' }}
            placeholder="One-line description"
            value={p.description}
            disabled={done}
            onChange={e => handleField(i, 'description', e.target.value)}
          />
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <GlassButton onClick={go} disabled={done} className="w-full mt-2 py-3 text-sm disabled:opacity-40">
          Continue
        </GlassButton>
      </motion.div>
    </div>
  )
}
