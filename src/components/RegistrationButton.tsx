import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiCalendar, FiLock } from 'react-icons/fi'
import { useLanguage } from '../i18n'
import { REGISTRATION_CLOSED, REGISTRATION_URL, REGISTRATION_OPENS, isRegistrationOpen } from '../event'

export default function RegistrationButton({ className = '', hero = false }: { className?: string; hero?: boolean }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(() => isRegistrationOpen(Date.now()))
  useEffect(() => {
    if (REGISTRATION_CLOSED) return
    const update = () => setOpen(isRegistrationOpen(Date.now()))
    const timer = window.setInterval(update, 1000)
    window.addEventListener('focus', update)
    return () => { clearInterval(timer); window.removeEventListener('focus', update) }
  }, [])
  if (REGISTRATION_CLOSED) return <span className={'registration-pending registration-closed ' + className} role="status"><FiLock aria-hidden="true" /><span>{t('REGISTREERIMINE', 'REGISTRATION')}{' '}<small>{t('ON LÕPPENUD', 'IS CLOSED')}</small></span></span>
  return open
    ? <a className={'button ' + className} href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">{hero ? t('TULEN MÄNGU TEGEMA', 'COUNT ME IN') : t('REGISTREERU', 'REGISTER')} <FiArrowUpRight /></a>
    : <span className={'registration-pending ' + className} role="status"><FiCalendar /><span>{t('REGISTREERIMINE', 'REGISTRATION')}<small>{t('AVANEB 14. SEPTEMBRIL', 'OPENS 14 SEPTEMBER')}</small></span><time className="sr-only" dateTime={REGISTRATION_OPENS}>{t('14. september 2026 kell 00.00 Eesti aja järgi', '14 September 2026 at 00:00 Estonian time')}</time></span>
}
