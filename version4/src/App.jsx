import { useState, useCallback } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro/Intro'
import Navbar from './components/Navbar/Navbar'
import LandingPage from './pages/Landing/LandingPage'
import ERPPage from './pages/ERP/ERPPage'
import SalesforcePage from './pages/Salesforce/SalesforcePage'
import ServiceNowPage from './pages/ServiceNow/ServiceNowPage'

function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const location = useLocation()

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <>
      <div className="grain" />
      
      <AnimatePresence mode="wait">
        {!introComplete && (
          <Intro key="intro" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <div className={`site-wrapper ${introComplete ? 'site-wrapper--visible' : ''}`}>
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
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

