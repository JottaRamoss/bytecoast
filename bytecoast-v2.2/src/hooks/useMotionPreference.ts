import { useLayoutEffect, useState } from 'react'

export function useMotionPreference() {
  const [media] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'))
  const [enabled, setEnabled] = useState(!media.matches)

  useLayoutEffect(() => {
    const update = () => setEnabled(!media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [media])

  useLayoutEffect(() => {
    document.documentElement.dataset.bcMotion = enabled ? 'on' : 'off'
    return () => { delete document.documentElement.dataset.bcMotion }
  }, [enabled])
  return enabled
}
