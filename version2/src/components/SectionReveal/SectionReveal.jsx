import { motion } from 'framer-motion'
import './SectionReveal.css'

function SectionReveal({ children, direction = 'up', delay = 0, className = '', id }) {
  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: -40 },
    right: { y: 0, x: 40 },
  }

  const offset = directionMap[direction] || directionMap.up

  return (
    <motion.section
      className={`section-reveal ${className}`}
      id={id}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.section>
  )
}

export default SectionReveal
