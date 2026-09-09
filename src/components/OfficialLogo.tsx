import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSiteMotion } from '../motion'
import { useLanguage } from '../i18n'

export default function OfficialLogo() {
  const { enabled } = useSiteMotion()
  const { t } = useLanguage()
  const [burst, setBurst] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const rotateX = useSpring(0, { stiffness: 170, damping: 17 })
  const rotateY = useSpring(0, { stiffness: 170, damping: 17 })
  const rotate = useSpring(0, { stiffness: 190, damping: 12 })
  const scale = useSpring(1, { stiffness: 260, damping: 12 })
  useEffect(() => {
    if (!enabled) { rotateX.jump(0); rotateY.jump(0); rotate.jump(0); scale.jump(1); setBurst(0); clearTimeout(timer.current) }
    return () => clearTimeout(timer.current)
  }, [enabled, rotateX, rotateY, rotate, scale])
  const reset = () => { rotateX.set(0); rotateY.set(0); scale.set(1) }
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (!enabled || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - rect.left) / rect.width - .5) * 24)
    rotateX.set(-((e.clientY - rect.top) / rect.height - .5) * 20)
    scale.set(1.04)
  }
  const pop = () => {
    if (!enabled) return
    clearTimeout(timer.current)
    rotate.jump(-12); rotate.set(0)
    scale.jump(.85); scale.set(1)
    setBurst(v => v + 1)
    timer.current = setTimeout(() => setBurst(0), 950)
  }
  return <div className="official-logo-stage">
    <div className="logo-idle">
      <motion.button className="official-logo-button" style={{ rotateX, rotateY, rotate, scale }} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onClick={pop} aria-label={t('Klõpsa logol ja pane see hüppama', 'Click the logo to make it bounce')}>
        <img className="official-logo-image" src="/img/ut-game-jam.png" alt="UT Game Jam" width="520" height="520" fetchPriority="high" draggable="false" />
      </motion.button>
    </div>
    {burst > 0 && enabled && <div className="logo-burst" key={burst} aria-hidden="true">{Array.from({ length: 20 }, (_, i) => {
      const angle = i / 20 * Math.PI * 2
      const radius = 125 + (i % 3) * 38
      return <i key={i} style={{ '--burst-x': Math.cos(angle) * radius + 'px', '--burst-y': Math.sin(angle) * radius + 'px', '--burst-turn': (i * 75) + 'deg', '--burst-color': ['#ff591f', '#0069b0', '#ffffff'][i % 3] } as CSSProperties} />
    })}</div>}
    <span className="logo-play-hint">{t('psst… klõpsa logol', 'psst… click the logo')} <span aria-hidden="true">↗</span></span>
  </div>
}
