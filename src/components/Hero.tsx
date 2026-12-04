import { useEffect, useState } from 'react'
import { FiMapPin } from 'react-icons/fi'
import { EVENT_DATE, EVENT_DATES, EVENT_END, EVENT_NAME } from '../event'
import RegistrationButton from './RegistrationButton'

const countdownUnits = [
  { label: 'Days', seconds: 86400 },
  { label: 'Hours', seconds: 3600, modulus: 24 },
  { label: 'Minutes', seconds: 60, modulus: 60 },
  { label: 'Seconds', seconds: 1, modulus: 60 },
]

function Countdown() {
  const [now, setNow] = useState(Date.now)
  const startsAt = Date.parse(EVENT_DATE)
  const endsAt = Date.parse(EVENT_END)

  useEffect(() => {
    if (now >= endsAt) return
    const timer = window.setTimeout(() => setNow(Date.now()), now < startsAt ? 1000 : 60000)
    return () => window.clearTimeout(timer)
  }, [now, startsAt, endsAt])

  if (now >= startsAt) {
    return <p className="event-status">{now < endsAt ? 'The jam is on!' : 'Thanks for jamming!'}</p>
  }

  const remaining = Math.ceil((startsAt - now) / 1000)
  return (
    <div className="countdown" role="timer" aria-label="Time until 22 January in Estonia">
      {countdownUnits.map(({ label, seconds, modulus }) => {
        const total = Math.floor(remaining / seconds)
        const value = modulus ? total % modulus : total
        return (
          <div className="time-unit" key={label}>
            <strong>{String(value).padStart(2, '0')}</strong>
            <span>{label}</span>
          </div>
        )
      })}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <h1 className="hero-title" id="hero-title">UT Pro Game Jam <span>2027</span></h1>
      <img
        className="hero-poster"
        src="/img/pro-game-jam-2027.png"
        alt="Come and make your best game."
        width={1920}
        height={1005}
        fetchPriority="high"
      />
      <div className="event-bar wrap" id="registration" aria-label={EVENT_NAME + ' event information'}>
        <div className="event-location">
          <strong>{EVENT_DATES}</strong>
          <span><FiMapPin aria-hidden="true" /> Delta Centre, Tartu or online</span>
        </div>
        <Countdown />
        <RegistrationButton />
      </div>
    </section>
  )
}
