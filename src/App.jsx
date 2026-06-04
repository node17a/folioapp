import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import HeroScreen from './components/screens/HeroScreen'
import ChatbotScreen from './components/screens/ChatbotScreen'
import ChooseVibeScreen from './components/screens/ChooseVibeScreen'
import SynthesizingScreen from './components/screens/SynthesizingScreen'
import PortfolioScreen from './components/screens/PortfolioScreen'

const PROGRESS_STEPS = { chatbot: 1, vibe: 2, synthesizing: 3 }

function ProgressBar({ screen }) {
  const step = PROGRESS_STEPS[screen]
  if (!step) return null
  const pct = (step / 3) * 100

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] pointer-events-none">
      {/* Gradient fill line */}
      <div className="h-[3px]" style={{ background: 'rgba(0,0,0,0.07)' }}>
        <motion.div
          className="h-full"
          style={{ background: 'linear-gradient(90deg, #FF6B8A 0%, #FFAB91 45%, #a855f7 100%)' }}
          animate={{ width: `${pct}%` }}
          initial={{ width: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
      </div>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState('hero')
  const [userName, setUserName] = useState('')
  const [uploadedProjects, setUploadedProjects] = useState([])
  const [selectedVibe, setSelectedVibe] = useState(null)

  return (
    <>
      <ScrollProgress />
      <ProgressBar screen={screen} />
      <AnimatePresence mode="wait">
        {screen === 'hero' && (
          <HeroScreen key="hero" onBuildNow={() => setScreen('chatbot')} />
        )}
        {screen === 'chatbot' && (
          <ChatbotScreen
            key="chatbot"
            onNext={(name, projects) => {
              setUserName(name)
              setUploadedProjects(projects || [])
              setScreen('vibe')
            }}
          />
        )}
        {screen === 'vibe' && (
          <ChooseVibeScreen key="vibe" onSelect={(vibe) => { setSelectedVibe(vibe); setScreen('synthesizing') }} />
        )}
        {screen === 'synthesizing' && (
          <SynthesizingScreen key="synthesizing" onComplete={() => setScreen('portfolio')} />
        )}
        {screen === 'portfolio' && (
          <PortfolioScreen key="portfolio" userName={userName} uploadedProjects={uploadedProjects} vibe={selectedVibe} />
        )}
      </AnimatePresence>
    </>
  )
}
