import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import HeroScreen from './components/screens/HeroScreen'
import ChatbotScreen from './components/screens/ChatbotScreen'
import ChooseVibeScreen from './components/screens/ChooseVibeScreen'
import SynthesizingScreen from './components/screens/SynthesizingScreen'
import PortfolioScreen from './components/screens/PortfolioScreen'

export default function App() {
  const [screen, setScreen] = useState('hero')
  const [userName, setUserName] = useState('')

  return (
    <>
      <ScrollProgress />
      <AnimatePresence mode="wait">
        {screen === 'hero' && (
          <HeroScreen key="hero" onBuildNow={() => setScreen('chatbot')} />
        )}
        {screen === 'chatbot' && (
          <ChatbotScreen
            key="chatbot"
            onNext={(name) => {
              setUserName(name)
              setScreen('vibe')
            }}
          />
        )}
        {screen === 'vibe' && (
          <ChooseVibeScreen key="vibe" onSelect={() => setScreen('synthesizing')} />
        )}
        {screen === 'synthesizing' && (
          <SynthesizingScreen key="synthesizing" onComplete={() => setScreen('portfolio')} />
        )}
        {screen === 'portfolio' && (
          <PortfolioScreen key="portfolio" userName={userName} />
        )}
      </AnimatePresence>
    </>
  )
}
