import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const MotionContext = createContext({ enabled: true, toggle: () => {} })
export function MotionProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [override, setOverride] = useState<boolean | null>(null)
  const enabled = override ?? !systemReduced
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setSystemReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? 'full' : 'reduced'
    return () => { delete document.documentElement.dataset.motion }
  }, [enabled])
  return <MotionContext.Provider value={{ enabled, toggle: () => setOverride(!enabled) }}>{children}</MotionContext.Provider>
}
export const useSiteMotion = () => useContext(MotionContext)
