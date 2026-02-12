import { useState, useCallback } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import IntroAnimation from './components/IntroAnimation/IntroAnimation'
import Navbar from './components/Navbar/Navbar'
import LandingPage from './pages/Landing/LandingPage'
import ERPServicePage from './pages/ERPService/ERPServicePage'
import SalesforceServicePage from './pages/SalesforceService/SalesforceServicePage'
import ServiceNowServicePage from './pages/ServiceNowService/ServiceNowServicePage'

function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const location = useLocation()

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <>
      {!introComplete && (
        <IntroAnimation onComplete={handleIntroComplete} />
      )}

      {/* Site content is always rendered in DOM but hidden until intro finishes.
          The intro's white wipe covers the transition — no separate fade needed. */}
      <div
        className={`site-content ${introComplete ? 'site-content--visible' : ''}`}
      >
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/erp" element={<ERPServicePage />} />
            <Route path="/salesforce" element={<SalesforceServicePage />} />
            <Route path="/servicenow" element={<ServiceNowServicePage />} />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  )
}

export default App
