import type { MutableRefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const prefersReduced = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScrollAnimations(
  root: HTMLElement,
  heroProgress: MutableRefObject<number>,
  servicesEl: HTMLElement | null
): () => void {
  const ctx = gsap.context(() => {
    if (prefersReduced()) {
      heroProgress.current = 1
      servicesEl?.classList.add('is-visible')
      return
    }

    const updateServices = (p: number) => {
      heroProgress.current = p
      if (!servicesEl) return
      servicesEl.classList.toggle('is-visible', p >= 0.8)
    }

    // Pin Hero while scrolling so Coin flips off the table and settles before services appear
    ScrollTrigger.create({
      trigger: '.hero',
      start: 'top top',
      end: '+=135%',
      pin: true,
      scrub: 0.45,
      onUpdate: (self) => updateServices(self.progress),
      onLeave: () => updateServices(1),
      onEnterBack: (self) => updateServices(self.progress)
    })

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        yPercent: Number(el.dataset.parallax),
        ease: 'none',
        scrollTrigger: { trigger: el, scrub: true }
      })
    })
    gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 })
    gsap.from('.fcoin', {
      y: -120,
      opacity: 0,
      stagger: 0.12,
      duration: 1.2,
      ease: 'bounce.out',
      scrollTrigger: { trigger: '.rewards', start: 'top 60%' }
    })
  }, root)
  return () => ctx.revert()
                           }
