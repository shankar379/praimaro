import { motion } from 'framer-motion'
import Hero from '../../components/Hero/Hero'
import Services from '../../components/Services/Services'
import About from '../../components/About/About'
import CTA from '../../components/CTA/CTA'
import Footer from '../../components/Footer/Footer'
import './LandingPage.css'

function LandingPage({ introComplete }) {
  return (
    <motion.main
      className="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero introComplete={introComplete} />
      <Services />
      <About />
      <CTA />
      <Footer />
    </motion.main>
  )
}

export default LandingPage

