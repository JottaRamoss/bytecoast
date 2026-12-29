import { useEffect, type RefObject } from 'react'

const revealTargets = [
  '.section-heading',
  '.service-card',
  '.demo-feature',
  '.demo-tile',
  '.work-picker',
  '.work-stage',
  '.work-bottom',
  '.quote-intro',
  '.quote-panel',
  '#faq .quote-grid > div:first-child',
  '#faq details',
  '.about-copy',
  '.process-list > h3',
  '.process-step',
  '.contact-copy',
  '.contact-form',
].join(',')

/** Progressive enhancement: the page stays visible without animation support. */
export function useMotion(main: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = main.current
    if (!root || !enabled) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const targets = [...root.querySelectorAll<HTMLElement>(revealTargets)]
    const hero = root.querySelector<HTMLElement>('.hero')
    let observer: IntersectionObserver | undefined
    let detachPointer = () => {}

    const clear = () => {
      observer?.disconnect()
      observer = undefined
      detachPointer()
      targets.forEach(el => {
        el.removeAttribute('data-bc-reveal')
        el.style.removeProperty('--bc-delay')
      })
    }

    const setup = () => {
      clear()

      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return
            const el = entry.target as HTMLElement
            el.dataset.bcReveal = 'visible'
            observer?.unobserve(el)
          })
        }, { threshold: 0.01, rootMargin: '0px 0px -8px 0px' })

        targets.forEach(el => {
          // Do not hide already visible content on a deep link or reload.
          if (el.getBoundingClientRect().top < window.innerHeight - 28) return
          const stagger = el.matches('.service-card, .demo-tile, #faq details, .process-step')
            ? Math.min([...el.parentElement!.children].indexOf(el), 3) * 95
            : 0
          el.style.setProperty('--bc-delay', `${stagger}ms`)
          el.dataset.bcReveal = 'pending'
          observer?.observe(el)
        })
      }

      if (hero && finePointer.matches) {
        let frame = 0
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(() => {
            const bounds = hero.getBoundingClientRect()
            if (!bounds.width || !bounds.height) return
            const x = (event.clientX - bounds.left) / bounds.width - 0.5
            const y = (event.clientY - bounds.top) / bounds.height - 0.5
            hero.style.setProperty('--bc-art-x', `${x * 48}px`)
            hero.style.setProperty('--bc-art-y', `${y * 35}px`)
          })
        }
        const reset = () => {
          cancelAnimationFrame(frame)
          hero.style.removeProperty('--bc-art-x')
          hero.style.removeProperty('--bc-art-y')
        }
        hero.addEventListener('pointermove', move, { passive: true })
        hero.addEventListener('pointerleave', reset)
        detachPointer = () => {
          hero.removeEventListener('pointermove', move)
          hero.removeEventListener('pointerleave', reset)
          reset()
        }
      }
    }

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const el = event.target.closest<HTMLElement>('[data-bc-reveal]')
      if (el?.dataset.bcReveal === 'pending') {
        el.removeAttribute('data-bc-reveal')
        observer?.unobserve(el)
      }
    }

    root.addEventListener('focusin', revealFocused)
    if (finePointer.addEventListener) finePointer.addEventListener('change', setup)
    else finePointer.addListener(setup)
    setup()
    return () => {
      clear()
      root.removeEventListener('focusin', revealFocused)
      if (finePointer.removeEventListener) finePointer.removeEventListener('change', setup)
      else finePointer.removeListener(setup)
    }
  }, [main, enabled])
}
