import { motion } from 'framer-motion'
import { services } from '../../data/services'
import PageHeader from '../../components/PageHeader/PageHeader'
import ExpandableContent from '../../components/ExpandableContent/ExpandableContent'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import CTABanner from '../../components/CTABanner/CTABanner'
import Footer from '../../components/Footer/Footer'
import '../ERPService/ERPServicePage.css'

const service = services.find((s) => s.id === 'servicenow')

function ServiceNowServicePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="ServiceNow Solutions"
        description="Streamline enterprise operations with AI-powered workflow automation and intelligent service management across IT, HR, and customer service."
        breadcrumb="ServiceNow"
      />

      <SectionReveal className="service-detail section-padding">
        <div className="container">
          <div className="service-detail__intro">
            <h2>Why ServiceNow with PRAIMERO?</h2>
            <p>
              ServiceNow is the leading digital workflow platform for
              enterprises. PRAIMERO takes it further by embedding AI at every
              level — from predictive incident management to intelligent
              automation that learns and adapts. We help organizations transform
              service delivery from reactive to proactive, reducing resolution
              times and improving satisfaction across the board.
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
        title="Ready to Modernize Your Workflows?"
        subtitle="Let us show you how AI-powered ServiceNow transforms enterprise operations."
        buttonText="Start a Conversation"
      />
      <Footer />
    </motion.main>
  )
}

export default ServiceNowServicePage
