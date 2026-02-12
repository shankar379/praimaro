import { motion } from 'framer-motion'
import Hero from '../../components/Hero/Hero'
import ServicesOverview from '../../components/ServicesOverview/ServicesOverview'
import AboutSection from '../../components/AboutSection/AboutSection'
import CTABanner from '../../components/CTABanner/CTABanner'
import Footer from '../../components/Footer/Footer'
import './LandingPage.css'

function LandingPage() {
  return (
    <motion.main
      className="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <ServicesOverview />
      <AboutSection />
      <CTABanner />
      <Footer />
    </motion.main>
  )
}

export default LandingPage
