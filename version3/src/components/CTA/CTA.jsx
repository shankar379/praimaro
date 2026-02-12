import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './CTA.css'

const ease = [0.16, 1, 0.3, 1]

function CTA() {
  return (
    <section className="cta section">
      <div className="container">
        <motion.div 
          className="cta__card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
        >
          {/* Background decoration */}
          <div className="cta__bg">
            <div className="cta__orb cta__orb--1" />
            <div className="cta__orb cta__orb--2" />
            <div className="cta__grid" />
          </div>

          <div className="cta__content">
            <motion.span 
              className="cta__label"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
            >
              Ready to Transform?
            </motion.span>

            <motion.h2 
              className="cta__title"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delayChildren: 0.3, staggerChildren: 0.08 }}
            >
              {["Let's", "build", "something", "extraordinary", "together"].map((word, i) => (
                <motion.span
                  key={i}
                  className="cta__title-word"
                  variants={{
                    hidden: { 
                      opacity: 0, 
                      y: 50,
                      filter: "blur(10px)"
                    },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1]
                      }
                    }
                  }}
                >
                  {word === "extraordinary" ? (
                    <em className="cta__title-em">{word}</em>
                  ) : (
                    word
                  )}
                  {i < 4 && " "}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p 
              className="cta__text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease }}
            >
              Whether you're modernizing legacy systems or pioneering new AI initiatives,
              our team is ready to help you achieve transformative results.
            </motion.p>

            <motion.div 
              className="cta__actions"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, ease }}
            >
              <Link to="/#contact" className="cta__btn cta__btn--primary" data-cursor="hover">
                <span>Start a Conversation</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="mailto:info@praimero.com" className="cta__btn cta__btn--outline" data-cursor="hover">
                <span>info@praimero.com</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA

