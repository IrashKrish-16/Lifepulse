
import { useEffect, useState } from 'react'
import Lenis from 'lenis'

import CursorGlow from './components/CursorGlow'
import Dashboard from './components/Dashboard'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import InputSection from './components/InputSection'
import ResultsSection from './components/ResultsSection'
import StorySection from './components/StorySection'
import AIInsights from './components/AIInsights'
import CinematicScroll from './components/CinematicScroll'
import AIReport from './components/AIReport'



import { calculateStats } from './utils/calculations'

export default function App() {

  const [data, setData] = useState({
    age: 20,
    screenTime: 7,
    sleep: 8,
    study: 3,
    gaming: 2,
    music: 2,
  })

  const stats = calculateStats(data)

  useEffect(() => {

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }

  }, [])

  return (
    <main>

      <ParticleBackground />

      <Navbar />

      <Hero />

      <CinematicScroll />

      <InputSection
        data={data}
        setData={setData}
      />

      <ResultsSection
        stats={stats}
      />

      <StorySection stats={stats} 
      
      />

      <Dashboard data={data} />

      

      <CursorGlow />

      <AIInsights data={data} />

      <AIReport data={data} />

      

    </main>
  )
}