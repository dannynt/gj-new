import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { useLanguage } from '../i18n'
import { DISCORD_URL } from '../event'
export default function Schedule() {
  const { t } = useLanguage()
  const days = [
    { date: '09', day: t('REEDE', 'FRIDAY'), title: t('Leiame oma tiimi.', 'Find your people.'), phase: t('ALGUS', 'START'), events: [t('Kohtume ja saame tuttavaks', 'Meet and get to know each other'), t('Inspiratsioon ja ideede jagamine', 'Find inspiration and share ideas'), t('Moodustame tiimid', 'Form your team')] },
    { date: '10', day: t('LAUPÄEV', 'SATURDAY'), title: t('Paneme ideed tööle.', 'Make it happen.'), phase: t('LOOMINE', 'CREATE'), events: [t('Mänguarendus täies hoos', 'Game development in full swing'), t('Katsetame, õpime ja aitame üksteist', 'Experiment, learn and help each other'), t('Kood, kunst, heli ja palju ideid', 'Code, art, sound and plenty of ideas')] },
    { date: '11', day: t('PÜHAPÄEV', 'SUNDAY'), title: t('Vajutame „Play”.', 'Press play.'), phase: t('ESITLUS', 'PLAY'), events: [t('Viimane lihv ja mängude esitamine', 'Final polish and game submissions'), t('Mängime üksteise mänge', 'Play each other’s games'), t('Esitlused ja ühine lõpetamine', 'Presentations and a shared celebration')] },
  ]
  return <section id="schedule" className="schedule-section section"><div className="wrap">
    <div className="section-heading"><div><p className="eyebrow">02 / {t('NÄDALAVAHETUSE PLAAN', 'THE WEEKEND PLAN')}</p><h2>{t('Kolm päeva.', 'Three days.')}<br /><span className="outline-text">{t('Lõputult võimalusi.', 'Endless possibilities.')}</span></h2></div><p>{t('9.–11. oktoober 2026', '9–11 October 2026')}<br />{t('Täpne ajakava ja kellaajad lisanduvad.', 'The detailed schedule and times are coming soon.')}</p></div>
    <div className="schedule-grid">{days.map((day, i) => <article className="day-card" key={day.date}><div className="day-top"><span>{day.day}</span><span>{t('OKTOOBER', 'OCTOBER')}</span></div><div className="day-number">{day.date}<span>{day.phase}</span></div><h3>{day.title}</h3><ul>{day.events.map(event => <li key={event}><span className="event-dot" />{event}</li>)}</ul><span className="day-progress" aria-hidden="true">0{i + 1} <FiArrowDown /></span></article>)}</div>
    <div className="schedule-note"><span>{t('Osale Delta keskuses Tartus või liitu veebis.', 'Join us at the Delta Centre in Tartu or take part online.')}</span><a className="text-link" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">{t('Liitu Discordiga', 'Join Discord')} <FiArrowUpRight /></a></div>
  </div></section>
}
