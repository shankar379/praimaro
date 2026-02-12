import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import './Services.css'

const ease = [0.16, 1, 0.3, 1]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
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

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        {/* Header */}
        <motion.div 
          className="services__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
        >
          <motion.span className="services__label" variants={fadeUp}>
            Our Expertise
          </motion.span>
          <motion.h2 className="services__title" variants={fadeUp}>
            Enterprise Solutions<br />
            <em>Powered by AI</em>
          </motion.h2>
          <motion.p className="services__subtitle" variants={fadeUp}>
            We specialize in three core platforms, delivering intelligent 
            automation and transformative insights for modern enterprises.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="services__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={container}
        >
          {services.map((service, index) => (
            <motion.article 
              key={service.id} 
              className="service-card"
              variants={fadeUp}
            >
              <div className="service-card__header">
                <span className="service-card__number">0{index + 1}</span>
                <h3 className="service-card__title">{service.title}</h3>
              </div>
              
              <p className="service-card__description">
                {service.shortDescription}
              </p>
              
              <ul className="service-card__features">
                {service.features.map((feature, i) => (
                  <li key={i} className="service-card__feature">
                    <span className="service-card__feature-dot" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link 
                to={service.route} 
                className="service-card__link" 
                data-cursor="hover"
              >
                <span>Explore {service.title}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 16L16 4M16 4H8M16 4V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              
              <div className="service-card__glow" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services

