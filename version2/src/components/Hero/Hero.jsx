import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import InteractiveNetwork from './InteractiveNetwork'
import './Hero.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__network-bg">
        <InteractiveNetwork />
      </div>

      <div className="hero__overlay" />

      <motion.div
        className="hero__center container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="hero__label" variants={itemVariants}>
          AI-Powered Enterprise Solutions
        </motion.span>

        <motion.h1 className="hero__title" variants={itemVariants}>
          We build the
          <br />
          <span className="hero__title-accent">future</span> of enterprise
        </motion.h1>

        <motion.p className="hero__subtitle" variants={itemVariants}>
          Harnessing artificial intelligence across Oracle ERP, Salesforce, and
          ServiceNow to transform how enterprises operate and grow.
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
        className="hero__stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="hero__stats-inner container">
          <div className="hero__stat">
            <span className="hero__stat-value">150+</span>
            <span className="hero__stat-label">Enterprise Clients</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">98%</span>
            <span className="hero__stat-label">Success Rate</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">3</span>
            <span className="hero__stat-label">Core Platforms</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">24/7</span>
            <span className="hero__stat-label">Support</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
