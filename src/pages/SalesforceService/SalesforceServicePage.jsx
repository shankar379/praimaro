import { motion } from 'framer-motion'
import { services } from '../../data/services'
import PageHeader from '../../components/PageHeader/PageHeader'
import ExpandableContent from '../../components/ExpandableContent/ExpandableContent'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import CTABanner from '../../components/CTABanner/CTABanner'
import Footer from '../../components/Footer/Footer'
import '../ERPService/ERPServicePage.css'

const service = services.find((s) => s.id === 'salesforce')

function SalesforceServicePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Salesforce Solutions"
        description="Transform customer relationships with AI-enhanced CRM solutions that drive engagement, revenue, and long-term loyalty."
        breadcrumb="Salesforce"
      />

      <SectionReveal className="service-detail section-padding">
        <div className="container">
          <div className="service-detail__intro">
            <h2>Why Salesforce with PRAIMERO?</h2>
            <p>
              Salesforce is the world's leading CRM platform, but its true
              potential is unlocked when powered by intelligent AI. PRAIMERO
              integrates advanced artificial intelligence into every layer of
              your Salesforce implementation — from predictive lead scoring to
              automated customer journeys — transforming your CRM from a
              database into a revenue engine.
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
        title="Ready to Supercharge Your CRM?"
        subtitle="Let us show you how AI-powered Salesforce transforms customer relationships."
        buttonText="Start a Conversation"
      />
      <Footer />
    </motion.main>
  )
}

export default SalesforceServicePage
