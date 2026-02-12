import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import Logo from '../Logo/Logo'
import './Navbar.css'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/erp', label: 'Oracle ERP' },
  { path: '/salesforce', label: 'Salesforce' },
  { path: '/servicenow', label: 'ServiceNow' },
]

const darkHeaderPages = ['/erp', '/salesforce', '/servicenow']

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollY = useScrollPosition()
  const location = useLocation()
  const scrolled = scrollY > 80

  const isOnDarkHeader = darkHeaderPages.includes(location.pathname)
  const useLightTheme = isOnDarkHeader && !scrolled

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${useLightTheme ? 'navbar--light' : ''}`}>
      <div className="navbar__inner container">
        <Logo variant={useLightTheme ? 'light' : 'dark'} animated />

        <div className="navbar__links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/#contact" className="navbar__cta">
            Get in Touch
          </Link>
        </div>

        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="navbar__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="navbar__mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`navbar__mobile-link ${location.pathname === link.path ? 'navbar__mobile-link--active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="navbar__cta"
                onClick={() => setMenuOpen(false)}
              >
                Get in Touch
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
