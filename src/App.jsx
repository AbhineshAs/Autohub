import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'


// Import Pages
import Home from './pages/Home'
import AISolutions from './pages/AISolutions'
import WhoWeAre from './WhoWeAre'
import WhatWeDo from './pages/WhatWeDo'
import Technologies from './pages/Technologies'
import Insights from './pages/Insights'
import Career from './pages/Career'
import Contact from './pages/Contact'
import CommonPage from './pages/CommonPage'

// Global Features
import useScrollReveal from './hooks/useScrollReveal'
import BackToTop from './components/BackToTop'

function App() {
  const [loading, setLoading] = useState(true)
  const [exitAnimation, setExitAnimation] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Initialize global scroll reveal
  useScrollReveal()

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolledPercentage = (scrolled / height) * 100
      setScrollProgress(scrolledPercentage)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Add loading class to body to prevent white flash
    document.body.classList.add('loading-active')

    // Increment progress from 0 to 100 over 2 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1
      })
    }, 20)

    const timer = setTimeout(() => {
      setExitAnimation(true)
      // Remove loading class from body slightly after exit starts
      setTimeout(() => {
        document.body.classList.remove('loading-active')
      }, 500)

      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }, 2200)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
      document.body.classList.remove('loading-active')
    }
  }, [])

  return (
    <>
      {loading && <Preloader isExit={exitAnimation} progress={progress} />}

      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>
      <div className={`app-container ${exitAnimation ? 'content-visible' : 'content-hidden'}`}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai-solutions" element={<AISolutions />} />

          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/industries" element={<CommonPage title="Industries" />} />
          <Route path="/our-approach" element={<CommonPage title="Our Approach" />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/our-partners" element={<CommonPage title="Our Partners" />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/career" element={<Career />} />
          <Route path="/careers" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <BackToTop />
      </div>
    </>
  )
}

export default App
