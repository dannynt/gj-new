import { useEffect } from 'react'
import { useSiteMotion } from '../motion'

export function useScrollReveals() {
  const { enabled } = useSiteMotion()
  useEffect(() => {
    const selector = '.about-image, .about-copy, .role-card, .section-heading, .day-card, .jam-card, .footer-community, .join-inner'
    if (!enabled || !('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { el.dataset.reveal = 'visible' })
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          el.dataset.reveal = 'visible'
          observer.unobserve(el)
        }
      })
    }, { threshold: .08, rootMargin: '0px 0px -25px 0px' })
    const register = () => {
      document.querySelectorAll<HTMLElement>(selector).forEach(el => {
        if (el.dataset.reveal) return
        // Only animate elements below the initial viewport, so above-fold content never disappears.
        if (el.getBoundingClientRect().top < window.innerHeight - 30) { el.dataset.reveal = 'visible'; return }
        el.dataset.reveal = 'pending'
        const siblings = Array.from(el.parentElement?.children ?? [])
        el.style.setProperty('--reveal-delay', Math.min(siblings.indexOf(el) * 85, 255) + 'ms')
        observer.observe(el)
      })
    }
    register()
    const mutations = new MutationObserver(register)
    mutations.observe(document.getElementById('main')!, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { delete el.dataset.reveal })
    }
  }, [enabled])
}
