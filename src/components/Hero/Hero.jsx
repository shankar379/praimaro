import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import InteractiveNetwork from './InteractiveNetwork'
import './Hero.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="hero__badge" variants={itemVariants}>
            Powered by Artificial Intelligence
          </motion.span>

          <motion.h1 className="hero__title" variants={itemVariants}>
            Transforming Enterprise
            <br />
            with <span className="hero__highlight">Intelligent</span> Solutions
          </motion.h1>

          <motion.p className="hero__subtitle" variants={itemVariants}>
            We help enterprises harness the power of AI across Oracle ERP,
            Salesforce, and ServiceNow to drive efficiency, innovation, and
            measurable growth.
          </motion.p>

          <motion.div className="hero__actions" variants={itemVariants}>
            <Link to="/#services" className="hero__btn hero__btn--primary">
              Explore Services
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/#contact" className="hero__btn hero__btn--secondary">
              Contact Us
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <InteractiveNetwork />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
