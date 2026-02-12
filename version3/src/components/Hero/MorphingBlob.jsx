import { useEffect, useRef } from 'react'
import './MorphingBlob.css'

function MorphingBlob() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let time = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.scale(dpr, dpr)
    }

    const noise = (x, y, t) => {
      const n = Math.sin(x * 0.01 + t) * Math.cos(y * 0.01 + t) +
                Math.sin((x + y) * 0.02 + t * 1.3) * 0.5 +
                Math.sin(x * 0.03 - t * 0.7) * Math.cos(y * 0.025 + t * 0.8) * 0.3
      return n * 0.5 + 0.5
    }

    const draw = () => {
      const w = canvas.width / (window.devicePixelRatio || 1)
      const h = canvas.height / (window.devicePixelRatio || 1)
      
      ctx.clearRect(0, 0, w, h)
      
      // Center
      const cx = w * 0.7
      const cy = h * 0.5
      const baseRadius = Math.min(w, h) * 0.35

      // Draw morphing blob
      const segments = 120
      const points = []

      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2
        const n = noise(
          Math.cos(angle) * 100,
          Math.sin(angle) * 100,
          time * 0.3
        )
        const radius = baseRadius * (0.7 + n * 0.5)
        points.push({
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius
        })
      }

      // Create gradient
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius * 1.2)
      gradient.addColorStop(0, 'rgba(200, 255, 0, 0.25)')
      gradient.addColorStop(0.5, 'rgba(200, 255, 0, 0.1)')
      gradient.addColorStop(1, 'rgba(200, 255, 0, 0)')

      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      
      for (let i = 1; i < points.length - 2; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2
        const yc = (points[i].y + points[i + 1].y) / 2
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc)
      }
      
      ctx.closePath()
      ctx.fillStyle = gradient
      ctx.fill()

      // Inner glow
      const innerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius * 0.6)
      innerGradient.addColorStop(0, 'rgba(200, 255, 0, 0.15)')
      innerGradient.addColorStop(1, 'rgba(200, 255, 0, 0)')
      
      ctx.beginPath()
      ctx.arc(cx, cy, baseRadius * 0.4, 0, Math.PI * 2)
      ctx.fillStyle = innerGradient
      ctx.fill()

      // Particles
      const particleCount = 30
      for (let i = 0; i < particleCount; i++) {
        const pAngle = (i / particleCount) * Math.PI * 2 + time * 0.2
        const pDist = baseRadius * (0.3 + Math.sin(time * 0.5 + i) * 0.3)
        const px = cx + Math.cos(pAngle) * pDist
        const py = cy + Math.sin(pAngle) * pDist
        const pSize = 1.5 + Math.sin(time + i) * 1
        const pAlpha = 0.3 + Math.sin(time * 2 + i) * 0.2

        ctx.beginPath()
        ctx.arc(px, py, pSize, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 255, 0, ${pAlpha})`
        ctx.fill()
      }

      time += 0.016
      animationId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="morphing-blob"
      aria-hidden="true"
    />
  )
}

export default MorphingBlob

