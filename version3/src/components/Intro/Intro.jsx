import { useEffect, useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Intro.css'

const ease = [0.16, 1, 0.3, 1]
const spring = { type: "spring", stiffness: 100, damping: 20 }

function Intro({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [showSkip, setShowSkip] = useState(false)

  // Floating orbs for background
  const orbs = useMemo(() => 
    Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      size: 150 + Math.random() * 250,
      delay: i * 0.3,
    }))
  , [])

  // Letter split for animation
  const prLetters = ['P', 'R']
  const aiLetters = ['A', 'I']
  const meroLetters = ['M', 'E', 'R', 'O']

  const stableComplete = useCallback(() => {
    onComplete()
  }, [onComplete])

  useEffect(() => {
    const timers = []
    const t = (fn, ms) => {
      const id = setTimeout(fn, ms)
      timers.push(id)
      return id
    }

    t(() => setPhase(1), 200)        // Orbs fade in
    t(() => setShowSkip(true), 1200)
    t(() => setPhase(2), 800)        // AI reveals with glow
    t(() => setPhase(3), 1800)       // PR + MERO slide in
    t(() => setPhase(4), 2800)       // Tagline fades
    t(() => setPhase(5), 4200)       // Exit sequence
    t(() => stableComplete(), 5200)  // Done

    return () => timers.forEach(clearTimeout)
  }, [stableComplete])

  const handleSkip = () => {
    setPhase(5)
    setTimeout(() => onComplete(), 700)
  }

  return (
    <motion.div
      className="intro"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Animated orbs */}
      <div className="intro__orbs">
        {orbs.map((orb) => (
          <motion.div
            key={orb.id}
            className="intro__orb"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={phase >= 1 ? { 
              opacity: [0, 0.6, 0.3],
              scale: [0.5, 1.2, 1],
            } : {}}
            transition={{ 
              duration: 2, 
              delay: orb.delay,
              ease 
            }}
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
            }}
          />
        ))}
      </div>

      {/* Grid lines */}
      <motion.div 
        className="intro__grid"
        initial={{ opacity: 0 }}
        animate={phase >= 1 ? { opacity: 0.15 } : {}}
        transition={{ duration: 1.5 }}
      />

      {/* Center content */}
      <motion.div
        className="intro__center"
        animate={phase >= 5 ? { 
          opacity: 0, 
          scale: 0.9,
          filter: 'blur(20px)'
        } : { 
          opacity: 1, 
          scale: 1,
          filter: 'blur(0px)'
        }}
        transition={{ duration: 0.8, ease }}
      >
        {/* Logo wordmark */}
        <div className="intro__wordmark">
          {/* PR */}
          <div className="intro__segment intro__pr">
            {prLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="intro__letter"
                initial={{ opacity: 0, x: -50, rotateY: -90 }}
                animate={phase >= 3 ? { 
                  opacity: 1, 
                  x: 0, 
                  rotateY: 0 
                } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.08,
                  ease 
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* AI - Hero letters */}
          <div className="intro__segment intro__ai">
            {/* Glow behind */}
            <motion.div
              className="intro__glow"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={phase >= 2 ? { 
                opacity: [0, 1, 0.5],
                scale: [0.3, 1.5, 1.2]
              } : {}}
              transition={{ duration: 1.5, ease }}
            />
            
            {aiLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="intro__letter intro__letter--ai"
                initial={{ opacity: 0, scale: 0, y: 50 }}
                animate={phase >= 2 ? { 
                  opacity: 1, 
                  scale: 1,
                  y: 0
                } : {}}
                transition={{ 
                  ...spring,
                  delay: i * 0.1 
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* MERO */}
          <div className="intro__segment intro__mero">
            {meroLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="intro__letter"
                initial={{ opacity: 0, x: 50, rotateY: 90 }}
                animate={phase >= 3 ? { 
                  opacity: 1, 
                  x: 0, 
                  rotateY: 0 
                } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.08,
                  ease 
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Decorative line */}
        <motion.div
          className="intro__line"
          initial={{ scaleX: 0 }}
          animate={phase >= 4 ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease }}
        />

        {/* Tagline */}
        <motion.p
          className="intro__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease }}
        >
          <span className="intro__tagline-word">Enterprise</span>
          <span className="intro__tagline-dot">·</span>
          <span className="intro__tagline-word">AI</span>
          <span className="intro__tagline-dot">·</span>
          <span className="intro__tagline-word">Solutions</span>
        </motion.p>
      </motion.div>

      {/* Exit curtains */}
      <motion.div
        className="intro__curtain intro__curtain--left"
        initial={{ scaleX: 0 }}
        animate={phase >= 5 ? { scaleX: 1 } : {}}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="intro__curtain intro__curtain--right"
        initial={{ scaleX: 0 }}
        animate={phase >= 5 ? { scaleX: 1 } : {}}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Skip button */}
      <AnimatePresence>
        {showSkip && phase < 5 && (
          <motion.button
            className="intro__skip"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Skip Intro
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Intro

