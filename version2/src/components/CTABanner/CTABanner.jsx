import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionReveal from '../SectionReveal/SectionReveal'
import './CTABanner.css'

function CTABanner({
  title = 'Ready to Transform Your Enterprise?',
  subtitle = 'Let us show you how AI-powered solutions can drive real results for your business.',
  buttonText = 'Get Started',
  buttonLink = '/#contact',
}) {
  return (
    <SectionReveal className="cta-banner section-padding">
      <div className="container">
        <div className="cta-banner__inner">
          <div className="cta-banner__glow" />
          <h2 className="cta-banner__title">{title}</h2>
          <p className="cta-banner__subtitle">{subtitle}</p>
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link to={buttonLink} className="cta-banner__btn">
              {buttonText}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  )
}

export default CTABanner
