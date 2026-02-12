import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useCallback } from 'react'
import './Hero3D.css'

const ease = [0.16, 1, 0.3, 1]

// Generate grid positions for cubes
const generateCubes = () => {
  const cubes = []
  const gridSize = 10
  
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      cubes.push({
        id: `${row}-${col}`,
        row,
        col,
        delay: (row + col) * 0.02,
      })
    }
  }
  return cubes
}

const cubes = generateCubes()

function Hero3D() {
  const [hoveredCube, setHoveredCube] = useState(null)
  const [nearbyHovered, setNearbyHovered] = useState([])

  const handleHover = useCallback((cube) => {
    setHoveredCube(cube?.id || null)
    
    if (cube) {
      const nearby = cubes.filter(c => {
        const rowDiff = Math.abs(c.row - cube.row)
        const colDiff = Math.abs(c.col - cube.col)
        return rowDiff <= 1 && colDiff <= 1 && c.id !== cube.id
      }).map(c => c.id)
      setNearbyHovered(nearby)
    } else {
      setNearbyHovered([])
    }
  }, [])

  return (
    <section className="hero">
      {/* 3D Scene with Plane and Cubes */}
      <div className="hero__scene">
        <div className="hero__scene-container">
          {/* The Base Plane */}
          <div className="hero__plane" />
          
          {/* Grid of Cubes */}
          <div className="hero__cubes-grid">
            {cubes.map((cube) => {
              const isHovered = hoveredCube === cube.id
              const isNearby = nearbyHovered.includes(cube.id)
              
              return (
                <motion.div
                  key={cube.id}
                  className={`hero__cube ${isHovered ? 'hero__cube--hovered' : ''} ${isNearby ? 'hero__cube--nearby' : ''}`}
                  style={{
                    '--row': cube.row,
                    '--col': cube.col,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ 
                    delay: 0.5 + cube.delay,
                    duration: 0.4,
                    ease 
                  }}
                  onMouseEnter={() => handleHover(cube)}
                  onMouseLeave={() => handleHover(null)}
                >
                  {/* Cube faces */}
                  <div className="hero__cube-inner">
                    <div className="hero__face hero__face--top" />
                    <div className="hero__face hero__face--bottom" />
                    <div className="hero__face hero__face--front" />
                    <div className="hero__face hero__face--back" />
                    <div className="hero__face hero__face--left" />
                    <div className="hero__face hero__face--right" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="hero__content">
          <motion.div 
            className="hero__brand"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <h1 className="hero__title">
              <span className="hero__title-main">PRAI</span>
              <span className="hero__title-accent">MERO</span>
            </h1>
          </motion.div>

          <motion.h2 
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease }}
          >
            Transforming Business with
            <span className="hero__subtitle-accent"> Intelligent Solutions</span>
          </motion.h2>

          <motion.p 
            className="hero__description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease }}
          >
            We architect AI-powered solutions across Oracle ERP, Salesforce, and
            ServiceNow—driving efficiency, insight, and measurable growth.
          </motion.p>

          <motion.div 
            className="hero__tags"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease }}
          >
            <span>AI</span>
            <span className="hero__tags-sep">\</span>
            <span>ERP</span>
            <span className="hero__tags-sep">\</span>
            <span>CRM</span>
            <span className="hero__tags-sep">\</span>
            <span>CLOUD</span>
            <span className="hero__tags-sep">\</span>
            <span>AUTOMATION</span>
          </motion.div>

          <motion.div 
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease }}
          >
            <Link to="/#contact" className="hero__btn hero__btn--outline">
              <span>Contact Us</span>
            </Link>
            <Link to="/#services" className="hero__btn hero__btn--primary">
              <span>Get Started</span>
              <span className="hero__btn-icon">+</span>
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Hero3D
