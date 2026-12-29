import { useEffect, useLayoutEffect, useState } from 'react'

const KEY = 'bytecoast.motion'
type Preference = 'on' | 'off' | null

function readPreference(): Preference {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'on' || value === 'off' ? value : null
  } catch {
    return null
  }
}

export function useMotionPreference() {
  const [preference, setPreference] = useState<Preference>(readPreference)
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const enabled = preference === null ? !systemReduced : preference === 'on'

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setSystemReduced(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.bcMotion = enabled ? 'on' : 'off'
    return () => { delete document.documentElement.dataset.bcMotion }
  }, [enabled])

  const toggle = () => {
    const next = enabled ? 'off' : 'on'
    setPreference(next)
    try { localStorage.setItem(KEY, next) } catch { /* choice remains for this visit */ }
  }

  return { enabled, toggle }
}
