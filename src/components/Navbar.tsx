import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { useLanguage } from '../i18n'
import RegistrationButton from './RegistrationButton'
export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  return <>
    <a className="skip-link" href="#main">{t('Liigu põhisisu juurde', 'Skip to content')}</a>
    <header className="nav-shell"><nav className="nav wrap" aria-label={t('Peamenüü', 'Main navigation')}>
      <a href="#hero" className="brand" aria-label="UT Game Jam"><img src="/img/ut-game-jam.png" alt="UT Game Jam" width="64" height="64" /><span className="brand-edition">9–11 OCT<br /><b>2026</b></span></a>
      <div className={'nav-links ' + (open ? 'is-open' : '')} id="navigation">
        {[[t('Üritusest', 'About'), '#about'], [t('Ajakava', 'Schedule'), '#schedule'], [t('Varasemad jämmid', 'Past jams'), '#past-jams']].map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <div className="nav-actions"><div className="language-switch" role="group" aria-label={t('Vali keel', 'Select language')}>
        <button lang="et" aria-pressed={language === 'et'} onClick={() => setLanguage('et')}>ET</button><span>/</span><button lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
      </div><RegistrationButton className="small" />
      <button className="menu-toggle" aria-label={t('Ava või sulge menüü', 'Toggle menu')} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button></div>
    </nav></header>
  </>
}
