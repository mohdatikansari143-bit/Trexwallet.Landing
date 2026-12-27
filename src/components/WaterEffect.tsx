import { useEffect, useRef } from 'react'
import { prefersReduced } from '../animations/ScrollAnimations'

type Ripple = {
  x: number
  y: number
  r: number
  maxR: number
  alpha: number
  speed: number
  lineWidth: number
}

type Bubble = {
  x: number
  y: number
  r: number
  vy: number
  wobble: number
  phase: number
  alpha: number
  ambient?: boolean
}

export default function WaterEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (prefersReduced()) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = window.innerWidth
    let h = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const ripples: Ripple[] = []
    const bubbles: Bubble[] = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.8 + Math.random() * 4.2,
      vy: 0.35 + Math.random() * 0.55,
      wobble: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.22,
      ambient: true
    }))

    const pointer = { x: -999, y: -999, active: false, glowAlpha: 0 }
    let lastMoveX = -999
    let lastMoveY = -999
    let lastSpawnTime = 0

    const spawnTap = (x: number, y: number) => {
      ripples.push(
        { x, y, r: 4, maxR: 130, alpha: 0.65, speed: 3.1, lineWidth: 2.2 },
        { x, y, r: 2, maxR: 88, alpha: 0.5, speed: 2.3, lineWidth: 1.4 },
        { x, y, r: 1, maxR: 52, alpha: 0.38, speed: 1.7, lineWidth: 1.0 }
      )
      for (let i = 0; i < 6; i++) {
        bubbles.push({
          x: x + (Math.random() - 0.5) * 28,
          y: y + (Math.random() - 0.5) * 18,
          r: 2 + Math.random() * 4.5,
          vy: 1.0 + Math.random() * 1.4,
          wobble: 0.6 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.55
        })
      }
    }

    const spawnDrag = (x: number, y: number) => {
      const now = performance.now()
      const dist = Math.hypot(x - lastMoveX, y - lastMoveY)
      if (dist < 14 && now - lastSpawnTime < 36) return
      lastMoveX = x
      lastMoveY = y
      lastSpawnTime = now

      ripples.push({
        x,
        y,
        r: 3,
        maxR: 68 + Math.random() * 24,
        alpha: 0.44,
        speed: 2.1,
        lineWidth: 1.5
      })
      if (Math.random() > 0.45) {
        bubbles.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 12,
          r: 1.6 + Math.random() * 3.2,
          vy: 0.8 + Math.random() * 1.1,
          wobble: 0.5 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.45
        })
      }
      if (ripples.length > 65) ripples.splice(0, ripples.length - 65)
      if (bubbles.length > 75) bubbles.splice(18, bubbles.length - 75)
    }

    const onPointerDown = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
      pointer.glowAlpha = 1
      spawnTap(e.clientX, e.clientY)
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.glowAlpha = Math.max(pointer.glowAlpha, 0.75)
      spawnDrag(e.clientX, e.clientY)
    }

    const onPointerUp = () => {
      pointer.active = false
    }

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      pointer.x = t.clientX
      pointer.y = t.clientY
      pointer.active = true
      pointer.glowAlpha = 1
      spawnDrag(t.clientX, t.clientY)
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    window.addEventListener('pointercancel', onPointerUp, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    let raf = 0
    let t = 0
    const draw = () => {
      t += 0.02
      ctx.clearRect(0, 0, w, h)

      // Subtle underwater pointer refraction wake
      if (pointer.glowAlpha > 0.01) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 70)
        g.addColorStop(0, `rgba(235, 242, 250, ${0.18 * pointer.glowAlpha})`)
        g.addColorStop(0.5, `rgba(175, 190, 205, ${0.08 * pointer.glowAlpha})`)
        g.addColorStop(1, 'rgba(20, 24, 30, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 70, 0, Math.PI * 2)
        ctx.fill()
        if (!pointer.active) pointer.glowAlpha *= 0.92
      }

      // Expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.r += rp.speed
        const progress = rp.r / rp.maxR
        const fade = rp.alpha * (1 - progress)

        if (progress >= 1 || fade <= 0.01) {
          ripples.splice(i, 1)
          continue
        }

        // Bright silver highlight wave crest
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(245, 248, 252, ${fade})`
        ctx.lineWidth = rp.lineWidth * (1 - progress * 0.45)
        ctx.stroke()

        // Inner dark water shadow ring for 3D underwater depth
        if (rp.r > 6) {
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, rp.r - 3, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(20, 24, 30, ${fade * 0.45})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      // Floating underwater bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]
        b.y -= b.vy
        b.x += Math.sin(t * 2.2 + b.phase) * b.wobble

        if (b.ambient) {
          if (b.y < -12) {
            b.y = h + 12
            b.x = Math.random() * w
          }
        } else {
          b.alpha -= 0.0045
          if (b.alpha <= 0.02 || b.y < -20) {
            bubbles.splice(i, 1)
            continue
          }
        }

        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(240, 245, 252, ${b.alpha})`
        ctx.lineWidth = 1
        ctx.stroke()

        // Specular shine dot on bubble
        ctx.beginPath()
        ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, Math.max(0.7, b.r * 0.25), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 1.1})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return <canvas className="water-canvas" ref={canvasRef} aria-hidden="true" />
}
