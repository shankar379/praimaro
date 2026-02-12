import { motion } from 'framer-motion'
import SectionReveal from '../SectionReveal/SectionReveal'
import './AboutSection.css'

const stats = [
  { value: '50+', label: 'Enterprise Clients' },
  { value: '3', label: 'Core Platforms' },
  { value: '99%', label: 'Client Retention' },
  { value: '24/7', label: 'Support Coverage' },
]

function AboutSection() {
  return (
    <SectionReveal className="about section-padding">
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <span className="about__label">Who We Are</span>
            <h2 className="about__title">
              A New Generation of{' '}
              <span className="about__highlight">Enterprise AI</span> Partner
            </h2>
            <p className="about__text">
              PRAIMERO is a young, dynamic organization built on a singular
              belief: that artificial intelligence should be at the core of every
              enterprise decision. We bring fresh thinking to established
              platforms like Oracle, Salesforce, and ServiceNow.
            </p>
            <p className="about__text">
              Our team of specialists combines deep platform expertise with
              cutting-edge AI capabilities, helping organizations move beyond
              traditional implementations to truly intelligent operations.
            </p>
          </div>

          <div className="about__stats">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="about__stat"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  )
}

export default AboutSection
