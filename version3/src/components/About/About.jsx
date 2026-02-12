import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import './About.css'

const ease = [0.16, 1, 0.3, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease }
  }
}

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          {/* Left - Image/Visual */}
          <div className="about__visual">
            <motion.div 
              className="about__image-wrapper"
              style={{ y }}
            >
              <div className="about__image">
                <div className="about__image-grid" />
                <div className="about__image-glow" />
                
                {/* Floating elements */}
                <motion.div 
                  className="about__float about__float--1"
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <span className="about__float-icon">◆</span>
                  <span className="about__float-text">AI</span>
                </motion.div>
                
                <motion.div 
                  className="about__float about__float--2"
                  animate={{ 
                    y: [0, 20, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 7, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  <span className="about__float-icon">●</span>
                  <span className="about__float-text">Data</span>
                </motion.div>
                
                <motion.div 
                  className="about__float about__float--3"
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, 3, 0]
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                >
                  <span className="about__float-icon">▲</span>
                  <span className="about__float-text">Cloud</span>
                </motion.div>
              </div>
              
              {/* Stats overlay - positioned on image */}
              <div className="about__stats-card">
                <div className="about__stat-item">
                  <span className="about__stat-number">10<sup>+</sup></span>
                  <span className="about__stat-text">Years of Excellence</span>
                </div>
              </div>
            </motion.div>
            
            {/* Features moved to left side */}
            <motion.div 
              className="about__features about__features--left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={container}
            >
              {[
                { icon: '◈', title: 'Deep Expertise', desc: 'Certified consultants across all major platforms' },
                { icon: '◉', title: 'AI-First Approach', desc: 'Every solution enhanced with intelligent automation' },
                { icon: '◇', title: 'Proven Results', desc: 'Track record of transformative outcomes' },
              ].map((feature, i) => (
                <motion.div key={i} className="about__feature" variants={fadeUp}>
                  <span className="about__feature-icon">{feature.icon}</span>
                  <div>
                    <h4 className="about__feature-title">{feature.title}</h4>
                    <p className="about__feature-desc">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right - Content */}
          <motion.div 
            className="about__content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
          >
            <motion.span className="about__label" variants={fadeUp}>
              About Us
            </motion.span>
            
            <motion.h2 className="about__title" variants={fadeUp}>
              We bridge the gap between
              <em> enterprise complexity</em> and{' '}
              <em>intelligent simplicity</em>
            </motion.h2>
            
            <motion.p className="about__text" variants={fadeUp}>
              PRAIMERO is a specialized AI consultancy focused exclusively on 
              enterprise platforms. We don't just implement technology—we 
              transform how organizations think, operate, and compete in the 
              digital age.
            </motion.p>
            
            <motion.p className="about__text" variants={fadeUp}>
              Our team of certified experts brings deep platform knowledge combined 
              with cutting-edge AI expertise to deliver solutions that are both 
              powerful and practical.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

