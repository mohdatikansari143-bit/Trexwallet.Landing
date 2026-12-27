import type { MutableRefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const prefersReduced = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScrollAnimations(
  root: HTMLElement,
  heroProgress: MutableRefObject<number>
): () => void {
  const ctx = gsap.context(() => {
    if (prefersReduced()) {
      heroProgress.current = 1
      return
    }

    ScrollTrigger.create({
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        heroProgress.current = self.progress
      }
    })

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' }
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        yPercent: Number(el.dataset.parallax),
        ease: 'none',
        scrollTrigger: { trigger: el, scrub: true }
      })
    })

    gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 26, repeat: -1 })
  }, root)

  return () => ctx.revert()
}
