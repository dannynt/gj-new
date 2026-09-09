import { useEffect, useState } from 'react'
import { FiArrowDown, FiMapPin, FiPause, FiPlay } from 'react-icons/fi'
import { FaGamepad } from 'react-icons/fa'
import { useLanguage } from '../i18n'
import RegistrationButton from './RegistrationButton'
import { EVENT_DATE, EVENT_END } from '../event'
export default function Hero() {
  const { t } = useLanguage()
  const [now, setNow] = useState(Date.now)
  const [paused, setPaused] = useState(false)
  const [boop, setBoop] = useState(0)
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [])
  useEffect(() => { document.documentElement.classList.toggle('motion-paused', paused); return () => document.documentElement.classList.remove('motion-paused') }, [paused])
  const diff = Math.max(0, new Date(EVENT_DATE).getTime() - now)
  const units = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60]
  const labels = [t('päeva', 'days'), t('tundi', 'hours'), t('minutit', 'minutes'), t('sekundit', 'seconds')]
  return <>
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <img className="hero-photo" src="/img/img3.jpg" alt="" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> UNIVERSITY OF TARTU GAME JAM 2026</p>
          <h1 id="hero-title"><span>{t('TULE JA TEE OMA', 'COME AND MAKE YOUR')}</span><strong>{t('ESIMENE', 'FIRST')}<br />{t('MÄNG!', 'GAME!')}</strong></h1>
          <p className="hero-description">{t('Üks nädalavahetus. Uued tiimikaaslased. Sinu mäng.', 'One weekend. New teammates. Your game.')}<br />{t('Võta kaasa uudishimu. Ülejäänu õpime koos.', 'Bring your curiosity. We’ll figure out the rest together.')}</p>
          <div className="hero-buttons"><RegistrationButton hero /><a className="text-link" href="#about">{t('Mis siin toimub?', 'What’s a game jam?')} <FiArrowDown /></a></div>
          <p className="hero-note">{t('Algajad oodatud', 'Beginners welcome')} <span>✦</span> {t('Delta või veebis', 'Delta or online')}</p>
        </div>
        <div className="hero-art">
          <span className="sticker welcome-sticker">{t('KOGEMUS POLE', 'NO EXPERIENCE')}<br />{t('VAJALIK!', 'NEEDED!')}</span>
          <button className="jam-logo" onClick={() => setBoop(v => v + 1)} aria-label={t('Pane logo hüppama', 'Make the logo jump')}>
            <svg className="logo-triangle" viewBox="0 0 500 500" aria-hidden="true"><path d="M32 166 L449 35 Q463 30 456 49 L329 460 Q325 478 311 460 L27 190 Q15 177 32 166 Z" fill="none" stroke="currentColor" strokeWidth="32" strokeLinejoin="round" /><path d="M25 164 L459 24 L326 479 Z M37 182 L446 41 L315 458 Z" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
            <span className="logo-words" key={boop}><span className="logo-ut">UT</span><span className="logo-game">GAME</span><span className="logo-jam">JAM</span></span>
            <span className="logo-year">20<br />26</span>
          </button>
          <div className="date-sticker sketch-frame"><span className="date-big">9–11 {t('OKT', 'OCT')}</span><span className="date-place"><FiMapPin /> {t('DELTA VÕI VEEBIS', 'DELTA OR ONLINE')}</span><span>Narva mnt 18, Tartu · 2026</span></div>
          <span className="art-star" aria-hidden="true">✳</span>
        </div>
      </div>
      <div className="hero-bottom wrap"><a href="#about" className="scroll-hint"><FiArrowDown /> {t('KERIME EDASI', 'SCROLL TO EXPLORE')}</a><button className="motion-button" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <FiPlay /> : <FiPause />}{paused ? t('Lülita liikumine sisse', 'Enable motion') : t('Peata liikumine', 'Pause motion')}</button></div>
    </section>
    <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0, 1, 2, 3].map(i => <span key={i}>{t('IDEE → TIIM → MÄNG', 'IDEA → TEAM → GAME')} <FaGamepad /> 9–11 {t('OKTOOBER', 'OCTOBER')} 2026 <span>✳</span> {t('SINU ESIMENE MÄNG ALGAB SIIT', 'YOUR FIRST GAME STARTS HERE')} <span>✳</span> </span>)}</div></div>
    <div className="countdown-section wrap"><div><p className="eyebrow">{t('JÄRGMINE SEIKLUS', 'THE NEXT ADVENTURE')}</p><h2>{diff > 0 ? t('Kohtume oktoobris.', 'See you in October.') : now < new Date(EVENT_END).getTime() ? t('Mängujämm on käimas!', 'The jam is on!') : t('Aitäh, mängutegijad!', 'Thank you, game makers!')}</h2><p className="countdown-caption">{t('9.–11. oktoober 2026 · Eesti aeg', '9–11 October 2026 · Estonian time')}</p></div>{diff > 0 && <div className="countdown" role="timer" aria-label={t('9. oktoobrini jäänud aeg', 'Time until October 9')}>{units.map((value, i) => <div className="time-unit" key={labels[i]}><strong>{String(value).padStart(2, '0')}</strong><span>{labels[i]}</span></div>)}</div>}</div>
  </>
}
