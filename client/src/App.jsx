import { Hero } from './components/Hero.jsx'
import { AICoach } from './components/AICoach.jsx'
import { ChallengeCarousel } from './components/ChallengeCarousel.jsx'
import { LeaderboardGlobe } from './components/LeaderboardGlobe.jsx'
import { FitCoinZone } from './components/FitCoinZone.jsx'
import { ChatPanel } from './components/ChatPanel.jsx'
import { VideoAnalyzer } from './components/VideoAnalyzer.jsx'

export default function App() {
  return (
    <div className="min-h-screen text-white relative overflow-x-hidden">
      <div className="fixed inset-0 -z-10 opacity-30 bg-neon-gradient blur-3xl" />
      <div className="pointer-events-none fixed inset-0" id="cursor-glow" />
      <Hero />
      <AICoach />
      <ChallengeCarousel />
      <LeaderboardGlobe />
      <FitCoinZone />
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto p-4">
        <VideoAnalyzer />
        <ChatPanel />
      </div>
      <footer className="text-center py-12 text-sm opacity-70">© {new Date().getFullYear()} AthliNet</footer>
    </div>
  )
}

