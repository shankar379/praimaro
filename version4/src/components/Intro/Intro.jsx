import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Intro.css'

const ease = [0.16, 1, 0.3, 1]

function Intro({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [showSkip, setShowSkip] = useState(false)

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

    t(() => setPhase(1), 200)
    t(() => setShowSkip(true), 1000)
    t(() => setPhase(2), 600)
    t(() => setPhase(3), 1400)
    t(() => setPhase(4), 2200)
    t(() => setPhase(5), 3200)
    t(() => stableComplete(), 4000)

    return () => timers.forEach(clearTimeout)
  }, [stableComplete])

  const handleSkip = () => {
    setPhase(5)
    setTimeout(() => onComplete(), 600)
  }

  const letters = ['P', 'R', 'A', 'I', 'M', 'E', 'R', 'O']

  return (
    <motion.div
      className="intro"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background grid */}
      <div className="intro__grid" />
      
      {/* Glow orbs */}
      <motion.div
        className="intro__orb intro__orb--1"
        animate={phase >= 1 ? { opacity: 0.6, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 2, ease }}
      />
      <motion.div
        className="intro__orb intro__orb--2"
        animate={phase >= 2 ? { opacity: 0.4, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 2, ease }}
      />

      {/* Center content */}
      <motion.div
        className="intro__center"
        animate={phase >= 5 ? { 
          opacity: 0, 
          scale: 0.8,
          y: -50 
        } : { 
          opacity: 1, 
          scale: 1,
          y: 0
        }}
        transition={{ duration: 0.6, ease }}
      >
        {/* 3D-style logo */}
        <div className="intro__logo">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              className={`intro__letter ${letter === 'A' || letter === 'I' ? 'intro__letter--accent' : ''}`}
              initial={{ 
                opacity: 0, 
                y: 100,
                rotateX: -90
              }}
              animate={phase >= 2 ? { 
                opacity: 1, 
                y: 0,
                rotateX: 0
              } : {}}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.08,
                ease: [0.34, 1.56, 0.64, 1]
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Underline */}
        <motion.div
          className="intro__line"
          initial={{ scaleX: 0 }}
          animate={phase >= 3 ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease }}
        />

        {/* Tagline */}
        <motion.p
          className="intro__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          Enterprise AI Solutions
        </motion.p>
      </motion.div>

      {/* Exit wipe */}
      <motion.div
        className="intro__wipe"
        initial={{ scaleY: 0 }}
        animate={phase >= 5 ? { scaleY: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Skip */}
      <AnimatePresence>
        {showSkip && phase < 5 && (
          <motion.button
            className="intro__skip"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.05 }}
          >
            Skip
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Intro

