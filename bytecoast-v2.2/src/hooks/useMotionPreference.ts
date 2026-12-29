import { useLayoutEffect, useState } from 'react'

export function useMotionPreference() {
  const [media] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'))
  const [systemEnabled, setSystemEnabled] = useState(!media.matches)
  // Follow the device by default; only an intentional click overrides it.
  const [choice, setChoice] = useState<boolean | null>(() => {
    try {
      const stored = sessionStorage.getItem('bytecoast-motion')
      return stored === 'on' ? true : stored === 'off' ? false : null
    } catch { return null }
  })
  const enabled = choice ?? systemEnabled

  useLayoutEffect(() => {
    const update = () => setSystemEnabled(!media.matches)
    if (media.addEventListener) media.addEventListener('change', update)
    else media.addListener(update)
    update()
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', update)
      else media.removeListener(update)
    }
  }, [media])

  useLayoutEffect(() => {
    document.documentElement.dataset.bcMotion = enabled ? 'on' : 'off'
    return () => { delete document.documentElement.dataset.bcMotion }
  }, [enabled])
  function toggle() {
    const next = !enabled
    setChoice(next)
    try { sessionStorage.setItem('bytecoast-motion', next ? 'on' : 'off') } catch {}
  }
  return { enabled, toggle }
}
