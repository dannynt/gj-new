import { FaDiscord, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa'
import RegistrationButton from './RegistrationButton'
import { DISCORD_URL, EVENT_DATES } from '../event'

const socials = [
  { icon: FaInstagram, url: 'https://www.instagram.com/cgvrlab/', label: 'Instagram' },
  { icon: FaFacebookF, url: 'https://www.facebook.com/cgvrlab', label: 'Facebook' },
  { icon: FaYoutube, url: 'https://www.youtube.com/@cgvrlab', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer id="contact">
      <div className="join-section">
        <div className="wrap join-inner">
          <div>
            <h2>See you at Delta.</h2>
            <p>{EVENT_DATES} · Tartu or online</p>
          </div>
          <RegistrationButton />
        </div>
      </div>
      <div className="wrap footer-main">
        <div className="footer-community">
          <FaDiscord aria-hidden="true" />
          <div>
            <h3>Join the Discord community</h3>
            <p>Find teammates, ask questions and get jam updates.</p>
          </div>
          <a className="text-link" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Join Discord</a>
        </div>
        <div className="footer-bottom">
          <div className="footer-organisers">
            <h3 className="eyebrow">ORGANISERS</h3>
            <div className="partner-logos">
              <a href="https://cs.ut.ee/en" target="_blank" rel="noopener noreferrer">
                <img src="/ati-en.svg" alt="University of Tartu Institute of Computer Science" width={273} height={42} />
              </a>
              <a href="https://cgvr.cs.ut.ee/" target="_blank" rel="noopener noreferrer">
                <img src="/cgvr.svg" alt="CGVR Lab" width={132} height={48} />
              </a>
            </div>
          </div>
          <div className="footer-contact">
            <a href="mailto:gamejams@ut.ee">gamejams@ut.ee</a>
            <div className="social-links">
              {socials.map(({ icon: Icon, url, label }) => (
                <a key={label} href={url} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" /></a>
              ))}
            </div>
          </div>
        </div>
        <p className="copyright">© 2027 University of Tartu Pro Game Jam</p>
      </div>
    </footer>
  )
}
