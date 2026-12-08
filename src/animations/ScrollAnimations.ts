import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReduced = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScrollAnimations(root: HTMLElement): () => void {
  const ctx = gsap.context(() => {
    if (prefersReduced()) return
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
    })
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.to(el, { yPercent: Number(el.dataset.parallax), ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
    })
    gsap.to('.hero-coin', {
      scale: 0.65, y: -60, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    })
    gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 })
    gsap.from('.fcoin', {
      y: -120, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'bounce.out',
      scrollTrigger: { trigger: '.rewards', start: 'top 60%' }
    })
  }, root)
  return () => ctx.revert()
}
