import { useState, useCallback } from 'react'
import VideoIntro from './components/intro/VideoIntro'
import StarfieldBackground from './components/layout/StarfieldBackground'
import Navigation from './components/layout/Navigation'
import Hero from './components/sections/Hero'
import ArcaneArchives from './components/sections/ArcaneArchives'
import Footer from './components/sections/Footer'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [showSite, setShowSite] = useState(false)

  const handleIntroDone = useCallback(() => {
    setIntroDone(true)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setShowSite(true))
    })
  }, [])

  return (
    <>
      {!introDone && <VideoIntro onComplete={handleIntroDone} />}

      <div
        className="min-h-screen transition-opacity duration-1000 ease-out"
        style={{ opacity: showSite ? 1 : 0 }}
      >
        <StarfieldBackground />
        <Navigation />
        <Hero />
        <ArcaneArchives />
        <Footer />
      </div>
    </>
  )
}
