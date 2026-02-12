import { useState, useCallback, useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro/Intro'
import Cursor from './components/Cursor/Cursor'
import Navbar from './components/Navbar/Navbar'
import LandingPage from './pages/Landing/LandingPage'
import ERPPage from './pages/ERP/ERPPage'
import SalesforcePage from './pages/Salesforce/SalesforcePage'
import ServiceNowPage from './pages/ServiceNow/ServiceNowPage'

function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [cursorHover, setCursorHover] = useState(false)
  const location = useLocation()

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  // Global hover detection for cursor
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target
      const isInteractive = target.matches('a, button, [data-cursor="hover"]') ||
        target.closest('a, button, [data-cursor="hover"]')
      setCursorHover(!!isInteractive)
    }

    document.addEventListener('mouseover', handleMouseOver)
    return () => document.removeEventListener('mouseover', handleMouseOver)
  }, [])

  return (
    <>
      <Cursor hover={cursorHover} />
      <div className="noise" />

      <AnimatePresence mode="wait">
        {!introComplete && <Intro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <div className={`site-wrapper ${introComplete ? 'site-wrapper--visible' : ''}`}>
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage introComplete={introComplete} />} />
            <Route path="/erp" element={<ERPPage />} />
            <Route path="/salesforce" element={<SalesforcePage />} />
            <Route path="/servicenow" element={<ServiceNowPage />} />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  )
}

export default App

