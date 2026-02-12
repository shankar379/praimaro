import { motion } from 'framer-motion'
import { services } from '../../data/services'
import PageHeader from '../../components/PageHeader/PageHeader'
import ExpandableContent from '../../components/ExpandableContent/ExpandableContent'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import CTABanner from '../../components/CTABanner/CTABanner'
import Footer from '../../components/Footer/Footer'
import './ERPServicePage.css'

const service = services.find((s) => s.id === 'erp')

function ERPServicePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Oracle ERP Solutions"
        description="End-to-end enterprise resource planning powered by AI-driven insights, intelligent automation, and real-time analytics across your organization."
        breadcrumb="Oracle ERP"
      />

      <SectionReveal className="service-detail section-padding">
        <div className="container">
          <div className="service-detail__intro">
            <h2>Why Oracle ERP with PRAIMERO?</h2>
            <p>
              Oracle's enterprise resource planning suite is among the most
              powerful in the world. When combined with PRAIMERO's AI-first
              approach, it becomes a truly intelligent platform that doesn't just
              manage your operations — it anticipates, recommends, and optimizes
              them. Our team brings deep Oracle expertise paired with
              cutting-edge artificial intelligence capabilities.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="service-modules section-padding">
        <div className="container">
          <h2 className="service-modules__title">Core Modules</h2>
          <div className="service-modules__list">
            {service.modules.map((mod, index) => (
              <ExpandableContent
                key={mod.name}
                title={mod.name}
                defaultOpen={index === 0}
              >
                <p>{mod.description}</p>
              </ExpandableContent>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="service-benefits section-padding">
        <div className="container">
          <h2 className="service-benefits__title">Key Benefits</h2>
          <div className="service-benefits__grid">
            {service.benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                className="service-benefits__item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="service-benefits__number">{String(index + 1).padStart(2, '0')}</div>
                <p className="service-benefits__text">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      <CTABanner
        title="Ready for Intelligent ERP?"
        subtitle="Let us transform your Oracle implementation with AI-powered capabilities."
        buttonText="Start a Conversation"
      />
      <Footer />
    </motion.main>
  )
}

export default ERPServicePage
