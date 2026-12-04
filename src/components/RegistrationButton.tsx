import { useEffect, useState } from 'react'
import { FiCalendar } from 'react-icons/fi'
import { EVENT_DATE, REGISTRATION_URL, REGISTRATION_DAY, REGISTRATION_OPENS, isRegistrationOpen } from '../event'

export default function RegistrationButton() {
  const [now, setNow] = useState(Date.now)
  const hasStarted = now >= Date.parse(EVENT_DATE)

  useEffect(() => {
    const update = () => setNow(Date.now())
    const timer = window.setInterval(update, 1000)
    window.addEventListener('focus', update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', update)
    }
  }, [])

  if (isRegistrationOpen(now)) {
    return <a className="button registration-button" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Register for the jam</a>
  }

  return (
    <div className="registration-status" role="status">
      <FiCalendar aria-hidden="true" />
      <div>
        <strong>Registration</strong>
        <span>
          {now < Date.parse(REGISTRATION_OPENS)
            ? <time dateTime={REGISTRATION_DAY}>Opens on 21 December</time>
            : hasStarted ? 'Closed' : 'Registration link coming soon'}
        </span>
      </div>
    </div>
  )
}
