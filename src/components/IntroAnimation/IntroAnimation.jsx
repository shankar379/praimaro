import { useEffect, useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './IntroAnimation.css'

// Smooth easing
const smooth = [0.4, 0, 0.2, 1]
const decel = [0, 0, 0.2, 1]

function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [showSkip, setShowSkip] = useState(false)

  // Stable particle positions
  const particles = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 2,
      delay: Math.random() * 2,
      duration: 5 + Math.random() * 5,
    }))
  }, [])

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

    // All timings overlap — no hard stops
    t(() => setPhase(1), 100)       // particles fade in
    t(() => setShowSkip(true), 1500)
    t(() => setPhase(2), 700)       // AI reveals (overlaps with particles still settling)
    t(() => setPhase(3), 1600)      // PR + MERO slide in
    t(() => setPhase(4), 2300)      // tagline + line
    t(() => setPhase(5), 3400)      // exit
    t(() => stableComplete(), 4400) // done — after exit animation finishes

    return () => timers.forEach(clearTimeout)
  }, [stableComplete])

  const handleSkip = () => {
    setPhase(5)
    setTimeout(() => onComplete(), 800)
  }

  return (
    <AnimatePresence>
      {phase < 6 && (
        <motion.div
          className="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Particles background */}
          <motion.div
            className="intro__particles"
            animate={{ opacity: phase >= 1 ? 0.6 : 0 }}
            transition={{ duration: 1.5, ease: decel }}
          >
            {particles.map((p) => (
              <div
                key={p.id}
                className="intro__particle"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                }}
              />
            ))}
          </motion.div>

          {/* Ambient horizontal glow that sweeps */}
          <motion.div
            className="intro__sweep"
            animate={
              phase >= 2
                ? { x: ['0%', '100%'], opacity: [0, 0.5, 0] }
                : { x: '0%', opacity: 0 }
            }
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />

          {/* Center content — exits as one unit */}
          <motion.div
            className="intro__center"
            animate={
              phase >= 5
                ? { opacity: 0, y: -50, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.6, ease: smooth }}
          >
            {/* Wordmark row */}
            <div className="intro__wordmark">
              {/* PR */}
              <motion.span
                className="intro__pr"
                initial={{ opacity: 0, x: -30 }}
                animate={
                  phase >= 3
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -30 }
                }
                transition={{ duration: 0.7, ease: smooth }}
              >
                PR
              </motion.span>

              {/* AI */}
              <motion.span
                className="intro__ai"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  phase >= 2
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.8, ease: [0.34, 1.3, 0.64, 1] }}
              >
                AI
              </motion.span>

              {/* MERO */}
              <motion.span
                className="intro__mero"
                initial={{ opacity: 0, x: 30 }}
                animate={
                  phase >= 3
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 30 }
                }
                transition={{ duration: 0.7, ease: smooth }}
              >
                MERO
              </motion.span>

              {/* Glow behind AI */}
              <motion.div
                className="intro__glow"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={
                  phase >= 2
                    ? { opacity: [0, 0.7, 0.35], scale: [0.6, 1.6, 1.2] }
                    : { opacity: 0, scale: 0.6 }
                }
                transition={{ duration: 1.4, ease: decel }}
              />
            </div>

            {/* Accent line */}
            <motion.div
              className="intro__line"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                phase >= 4
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, ease: smooth }}
            />

            {/* Tagline */}
            <motion.p
              className="intro__tagline"
              initial={{ opacity: 0, y: 12 }}
              animate={
                phase >= 4
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.6, ease: smooth, delay: phase >= 4 ? 0.1 : 0 }}
            >
              Enterprise AI Solutions
            </motion.p>
          </motion.div>

          {/* Full-screen overlay for exit wipe */}
          <motion.div
            className="intro__wipe"
            initial={{ scaleY: 0 }}
            animate={phase >= 5 ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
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
                transition={{ duration: 0.3 }}
              >
                Skip
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroAnimation
