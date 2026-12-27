import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced } from './ScrollAnimations'

gsap.registerPlugin(ScrollTrigger)

// Splits every [data-split] element into masked words and slides them up on scroll.
export function initHeadings(root: HTMLElement): () => void {
  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const text = el.dataset.orig ?? el.textContent ?? ''
      el.dataset.orig = text
      el.setAttribute('aria-label', text)
      el.textContent = ''
      text.split(' ').forEach((word) => {
        const w = document.createElement('span')
        w.className = 'w'
        w.setAttribute('aria-hidden', 'true')
        const s = document.createElement('span')
        s.textContent = word
        w.appendChild(s)
        el.appendChild(w)
      })
      if (prefersReduced()) return
      gsap.from(el.querySelectorAll('.w > span'), {
        yPercent: 115, rotate: 6, duration: 1.1, ease: 'power4.out', stagger: 0.07,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      })
    })
  }, root)
  return () => ctx.revert()
    }
