import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import Footer from '../../components/Footer/Footer'
import './ServicePage.css'

const ease = [0.16, 1, 0.3, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } }
}

function ERPPage() {
  const service = services.find(s => s.id === 'erp')

  return (
    <motion.main
      className="sp"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="sp__hero">
        <div className="sp__hero-bg">
          <div className="sp__hero-gradient" />
          <div className="sp__hero-grid" />
        </div>
        <div className="container">
          <motion.div 
            className="sp__hero-content"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div className="sp__breadcrumb" variants={fadeUp}>
              <Link to="/">Home</Link>
              <span>/</span>
              <span>{service.title}</span>
            </motion.div>
            <motion.h1 className="sp__title" variants={fadeUp}>
              {service.title}
              <em> Solutions</em>
            </motion.h1>
            <motion.p className="sp__desc" variants={fadeUp}>
              {service.shortDescription}
            </motion.p>
            <motion.div className="sp__tags" variants={fadeUp}>
              {service.features.map((f, i) => (
                <span key={i} className="sp__tag">{f}</span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Modules */}
      <section className="sp__modules section">
        <div className="container">
          <motion.h2 
            className="sp__section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Core <em>Modules</em>
          </motion.h2>
          <div className="sp__modules-grid">
            {service.modules.map((m, i) => (
              <motion.div 
                key={i} 
                className="sp__module"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="sp__module-num">0{i + 1}</span>
                <h3>{m.name}</h3>
                <p>{m.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="sp__benefits section">
        <div className="container">
          <motion.h2 
            className="sp__section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Key <em>Benefits</em>
          </motion.h2>
          <ul className="sp__benefits-list">
            {service.benefits.map((b, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="sp__check">✓</span>
                {b}
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/#contact" className="sp__cta-btn">
              Get Started
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.main>
  )
}

export default ERPPage

