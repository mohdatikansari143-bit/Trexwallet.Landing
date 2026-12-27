import gsap from 'gsap'
import { prefersReduced } from './ScrollAnimations'

// Custom cursor + magnetic buttons. Disabled on touch devices and for reduced motion.
export function initCursor(cursor: HTMLElement): () => void {
  if (window.matchMedia('(pointer: coarse)').matches || prefersReduced()) return () => {}
  cursor.classList.add('on')
  const qx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' })
  const qy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' })
  const move = (e: PointerEvent) => {
    qx(e.clientX)
    qy(e.clientY)
    cursor.classList.toggle('big', !!(e.target as HTMLElement).closest('a,button,[data-magnetic]'))
  }
  window.addEventListener('pointermove', move, { passive: true })

  const cleanups: Array<() => void> = []
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      gsap.to(el, { x: (e.clientX - (r.left + r.width / 2)) * 0.35, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4 })
    }
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' })
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    cleanups.push(() => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) })
  })

  return () => {
    window.removeEventListener('pointermove', move)
    cleanups.forEach((fn) => fn())
    cursor.classList.remove('on')
  }
}
