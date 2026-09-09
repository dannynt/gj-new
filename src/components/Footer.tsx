import { FaDiscord, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { useLanguage } from '../i18n'
import RegistrationButton from './RegistrationButton'
import { DISCORD_URL } from '../event'
export default function Footer() {
  const { t } = useLanguage()
  return <footer id="contact">
    <div className="join-section"><div className="wrap join-inner"><div><p className="eyebrow">{t('JÄRGMINE MÄNG VÕIB OLLA SINU OMA', 'THE NEXT GAME COULD BE YOURS')}</p><h2>{t('VALMIS?', 'READY?')} <span>{t('TEEME ÄRA!', 'LET’S MAKE IT!')}</span></h2><p>{t('9.–11. oktoober 2026 · Delta keskus, Tartu või veebis', '9–11 October 2026 · Delta Centre, Tartu or online')}</p></div><RegistrationButton className="dark-button" /></div></div>
    <div className="wrap footer-main"><div className="footer-community"><FaDiscord /><div><h3>{t('Seiklus algab juba Discordis.', 'The adventure starts on Discord.')}</h3><p>{t('Leia tiimikaaslasi, küsi nõu ja püsi uudistega kursis.', 'Find teammates, ask questions and keep up with the news.')}</p></div><a className="text-link" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">{t('Liitu kogukonnaga', 'Join the community')} <FiArrowUpRight /></a></div>
    <div className="footer-bottom"><div className="partner-logos"><a href="https://cs.ut.ee" target="_blank" rel="noopener noreferrer"><img src="/ati.svg" alt={t('Tartu Ülikooli arvutiteaduse instituut', 'University of Tartu Institute of Computer Science')} /></a><a href="https://cgvr.cs.ut.ee" target="_blank" rel="noopener noreferrer"><img src="/cgvr.svg" alt="CGVR Lab" /></a></div><div className="footer-contact"><a href="mailto:gamejams@ut.ee">gamejams@ut.ee <FiArrowUpRight /></a><div className="social-links">{[{ icon: FaInstagram, url: 'https://www.instagram.com/cgvrlab/', label: 'Instagram' }, { icon: FaFacebookF, url: 'https://www.facebook.com/cgvrlab', label: 'Facebook' }, { icon: FaYoutube, url: 'https://www.youtube.com/@cgvrlab', label: 'YouTube' }].map(s => <a key={s.label} href={s.url} aria-label={s.label} target="_blank" rel="noopener noreferrer"><s.icon /></a>)}</div></div></div><div className="copyright"><span>© 2026 University of Tartu Game Jam</span><span>{t('Tehtud mänguloojatele. Kohtumiseni Tartus!', 'Made for game makers. See you in Tartu!')}</span></div></div>
  </footer>
}
