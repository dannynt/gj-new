import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { EVENT_NAME } from '../event'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Past jams', href: '#past-jams' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav-shell">
        <nav className="nav wrap" aria-label="Main navigation">
          <a href="#hero" className="brand" aria-label={EVENT_NAME}>
            <span>UT <b>PRO</b> GAME JAM</span>
            <span className="brand-year">27</span>
          </a>
          <div className={open ? 'nav-links is-open' : 'nav-links'} id="navigation">
            {links.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="nav-register" href="#registration" onClick={() => setOpen(false)}>Registration</a>
            <button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
              {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>
    </>
  )
}
