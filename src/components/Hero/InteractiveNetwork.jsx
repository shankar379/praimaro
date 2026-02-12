import { useEffect, useRef, useCallback } from 'react'

const NODE_COUNT = 100
const CONNECT_DIST = 110
const MOUSE_RADIUS = 160
const MOUSE_PULL = 0.018

function InteractiveNetwork() {
  const canvasRef = useRef(null)
  const nodesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const rafRef = useRef(null)

  const initNodes = useCallback((w, h) => {
    const nodes = []
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        baseRadius: 1.5 + Math.random() * 2,
        radius: 2,
      })
    }
    nodesRef.current = nodes
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let w, h

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (nodesRef.current.length === 0) {
        initNodes(w, h)
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000
      mouseRef.current.y = -1000
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    const handleTouch = (e) => {
      const touch = e.touches[0]
      if (touch) {
        const rect = canvas.getBoundingClientRect()
        mouseRef.current.x = touch.clientX - rect.left
        mouseRef.current.y = touch.clientY - rect.top
      }
    }
    const handleTouchEnd = () => {
      mouseRef.current.x = -1000
      mouseRef.current.y = -1000
    }

    canvas.addEventListener('touchmove', handleTouch, { passive: true })
    canvas.addEventListener('touchend', handleTouchEnd)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const nodes = nodesRef.current
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > w) node.vx *= -1
        if (node.y < 0 || node.y > h) node.vy *= -1
        node.x = Math.max(0, Math.min(w, node.x))
        node.y = Math.max(0, Math.min(h, node.y))

        const dx = node.x - mx
        const dy = node.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_PULL
          node.vx -= (dx / dist) * force
          node.vy -= (dy / dist) * force
        }

        node.vx *= 0.997
        node.vy *= 0.997

        const targetR = dist < MOUSE_RADIUS
          ? node.baseRadius + (1 - dist / MOUSE_RADIUS) * 2.5
          : node.baseRadius
        node.radius += (targetR - node.radius) * 0.08
      }

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.2

            const midX = (nodes[i].x + nodes[j].x) / 2
            const midY = (nodes[i].y + nodes[j].y) / 2
            const mouseDist = Math.sqrt((midX - mx) ** 2 + (midY - my) ** 2)
            const boost = mouseDist < MOUSE_RADIUS
              ? (1 - mouseDist / MOUSE_RADIUS) * 0.4
              : 0

            if (alpha + boost > 0.01) {
              ctx.beginPath()
              ctx.moveTo(nodes[i].x, nodes[i].y)
              ctx.lineTo(nodes[j].x, nodes[j].y)
              ctx.strokeStyle = `rgba(242, 122, 26, ${alpha + boost})`
              ctx.lineWidth = 0.7
              ctx.stroke()
            }
          }
        }
      }

      // Nodes
      for (const node of nodes) {
        const dx = node.x - mx
        const dy = node.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        const nearCursor = dist < MOUSE_RADIUS

        if (nearCursor) {
          const glowAlpha = (1 - dist / MOUSE_RADIUS) * 0.3
          ctx.beginPath()
          ctx.arc(node.x, node.y, node.radius + 5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(242, 122, 26, ${glowAlpha})`
          ctx.fill()
        }

        const baseAlpha = nearCursor
          ? 0.4 + (1 - dist / MOUSE_RADIUS) * 0.5
          : 0.3
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(242, 122, 26, ${baseAlpha})`
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      canvas.removeEventListener('touchmove', handleTouch)
      canvas.removeEventListener('touchend', handleTouchEnd)
    }
  }, [initNodes])

  return (
    <div className="hero__network">
      <canvas ref={canvasRef} className="hero__network-canvas" />
      
    </div>
  )
}

export default InteractiveNetwork
