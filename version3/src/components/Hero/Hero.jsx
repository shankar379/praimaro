import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ResendCube from './ResendCube'
import './Hero.css'

const ease = [0.16, 1, 0.3, 1]

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease }
  }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 1, ease, delay: 0.4 }
  }
}

function Hero({ introComplete }) {
  return (
    <section className="hero">
      {/* Background */}
      <div className="hero__bg">
        <div className="hero__gradient" />
      </div>

      <div className="hero__container container">
        <div className="hero__layout">
          {/* Left Content */}
          <motion.div
            className="hero__content"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {/* Headline */}
            <motion.h1 className="hero__title" variants={fadeUp}>
              <span className="hero__title-line">Enterprise</span>
              <span className="hero__title-line">Solutions</span>
            </motion.h1>

            {/* Description */}
            <motion.p className="hero__description" variants={fadeUp}>
              The best way to transform your business with intelligent automation.
              Deliver enterprise solutions powered by AI at scale.
            </motion.p>

            {/* Actions */}
            <motion.div className="hero__actions" variants={fadeUp}>
              <Link to="/#services" className="hero__btn hero__btn--primary" data-cursor="hover">
                <span>Get Started</span>
              </Link>
              <Link to="/#about" className="hero__btn hero__btn--ghost" data-cursor="hover">
                <span>Documentation</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right - 3D Cube */}
          <motion.div
            className="hero__visual"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
          >
            <ResendCube introComplete={introComplete} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
