import { motion } from 'framer-motion'
import { services } from '../../data/services'
import ServiceCard from '../ServiceCard/ServiceCard'
import SectionReveal from '../SectionReveal/SectionReveal'
import './ServicesOverview.css'

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function ServicesOverview() {
  return (
    <SectionReveal className="services section-padding" id="services">
      <div className="container">
        <div className="services__header">
          <span className="services__label">What We Do</span>
          <h2 className="services__title">
            Enterprise Solutions Powered by{' '}
            <span className="services__highlight">AI</span>
          </h2>
          <p className="services__subtitle">
            We deliver intelligent solutions across three core enterprise
            platforms, enabling organizations to automate, predict, and grow.
          </p>
        </div>

        <motion.div
          className="services__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div key={service.id} variants={cardVariants}>
              <ServiceCard
                title={service.title}
                description={service.shortDescription}
                features={service.features}
                route={service.route}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  )
}

export default ServicesOverview
