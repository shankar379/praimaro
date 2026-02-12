import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Footer/Footer'
import './ServicePage.css'

const ease = [0.16, 1, 0.3, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } }
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}

function ServicePage({ service }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <motion.main
      className="service-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="sp-hero" ref={heroRef}>
        <div className="sp-hero__bg">
          <div className="sp-hero__gradient" />
          <div className="sp-hero__grid" />
          <motion.div 
            className="sp-hero__orb" 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <motion.div 
          className="sp-hero__content container"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={container}
          >
            <motion.div className="sp-hero__breadcrumb" variants={fadeUp}>
              <Link to="/" className="sp-hero__back">Home</Link>
              <span className="sp-hero__sep">/</span>
              <span className="sp-hero__current">{service.title}</span>
            </motion.div>

            <motion.h1 className="sp-hero__title" variants={fadeUp}>
              {service.title}
              <span className="sp-hero__accent"> Solutions</span>
            </motion.h1>

            <motion.p className="sp-hero__description" variants={fadeUp}>
              {service.shortDescription}
            </motion.p>

            <motion.div className="sp-hero__features" variants={fadeUp}>
              {service.features.map((feature, i) => (
                <span key={i} className="sp-hero__feature">
                  {feature}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="sp-hero__scroll">
          <span>Explore</span>
          <div className="sp-hero__scroll-line">
            <div className="sp-hero__scroll-dot" />
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="sp-modules section">
        <div className="container">
          <motion.div 
            className="sp-modules__header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
          >
            <motion.span className="sp-modules__label" variants={fadeUp}>
              Core Modules
            </motion.span>
            <motion.h2 className="sp-modules__title" variants={fadeUp}>
              Comprehensive <em>Capabilities</em>
            </motion.h2>
          </motion.div>

          <motion.div 
            className="sp-modules__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
          >
            {service.modules.map((module, i) => (
              <motion.div 
                key={i} 
                className="sp-module"
                variants={fadeUp}
              >
                <span className="sp-module__number">0{i + 1}</span>
                <h3 className="sp-module__name">{module.name}</h3>
                <p className="sp-module__desc">{module.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="sp-benefits section">
        <div className="container">
          <div className="sp-benefits__grid">
            <motion.div 
              className="sp-benefits__content"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={container}
            >
              <motion.span className="sp-benefits__label" variants={fadeUp}>
                Why Choose Us
              </motion.span>
              <motion.h2 className="sp-benefits__title" variants={fadeUp}>
                Transformative <em>Benefits</em>
              </motion.h2>
              
              <motion.ul className="sp-benefits__list" variants={fadeUp}>
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="sp-benefits__item">
                    <span className="sp-benefits__check">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7L5.5 10.5L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {benefit}
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUp}>
                <Link to="/#contact" className="sp-benefits__btn" data-cursor="hover">
                  <span>Get Started</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </motion.div>
            </motion.div>

            <div className="sp-benefits__visual">
              <div className="sp-benefits__card">
                <div className="sp-benefits__card-glow" />
                <div className="sp-benefits__card-content">
                  <span className="sp-benefits__card-icon">◈</span>
                  <span className="sp-benefits__card-title">AI-Powered</span>
                  <span className="sp-benefits__card-text">Intelligence at every layer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sp-cta section">
        <div className="container">
          <motion.div 
            className="sp-cta__card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <h2 className="sp-cta__title">
              Ready to transform with <em>{service.title}</em>?
            </h2>
            <p className="sp-cta__text">
              Let's discuss how we can help you achieve your enterprise goals.
            </p>
            <Link to="/#contact" className="sp-cta__btn" data-cursor="hover">
              <span>Schedule a Consultation</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.main>
  )
}

export default ServicePage

