import { useEffect, useRef } from 'react'
import './AIVisual.css'

function AIVisual({ count = 25, className = '' }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const dots = []
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div')
      dot.className = 'ai-visual__dot'
      dot.style.left = `${Math.random() * 100}%`
      dot.style.top = `${Math.random() * 100}%`
      dot.style.animationDelay = `${Math.random() * 5}s`
      dot.style.animationDuration = `${6 + Math.random() * 6}s`
      dot.style.width = dot.style.height = `${2 + Math.random() * 3}px`
      dot.style.opacity = 0.2 + Math.random() * 0.4
      container.appendChild(dot)
      dots.push(dot)
    }

    return () => {
      dots.forEach((d) => d.remove())
    }
  }, [count])

  return <div ref={containerRef} className={`ai-visual ${className}`} />
}

export default AIVisual
