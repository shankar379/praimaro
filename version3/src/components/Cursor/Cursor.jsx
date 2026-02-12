import { useEffect, useRef } from 'react'
import './Cursor.css'

function Cursor({ hover }) {
  const cursorRef = useRef(null)
  const position = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Only enable on desktop with pointer
    if (window.matchMedia('(hover: none)').matches) return

    const handleMouseMove = (e) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    const animate = () => {
      // Smooth lerp
      position.current.x += (target.current.x - position.current.x) * 0.15
      position.current.y += (target.current.y - position.current.y) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${position.current.x - 8}px, ${position.current.y - 8}px)`
      }

      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    const raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null
  }

  return (
    <div 
      ref={cursorRef} 
      className={`cursor ${hover ? 'cursor--hover' : ''}`} 
    />
  )
}

export default Cursor

