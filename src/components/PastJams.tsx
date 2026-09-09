import { FiArrowUpRight, FiUsers, FiPlus, FiMinus } from 'react-icons/fi'
import { FaGamepad } from 'react-icons/fa'
import { useState } from 'react'
import { useLanguage } from '../i18n'
import { pastJams as archive } from '../data/pastJams'
const jams = [
  { title: 'TÜ Mängujämm 2026', date: '17.–19. aprill 2026', participants: 74, teams: 15, theme: 'Signal', url: 'https://cgvr.cs.ut.ee/tartu-ulikooli-mangujamm-2026/', image: '/img/jam-spring-2026.jpg' },
  ...archive,
]
const months: Record<string, string> = { Jaanuar: 'January', Veebruar: 'February', Aprill: 'April', Oktoober: 'October', aprill: 'April' }
export default function PastJams() {
  const { language, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? jams : jams.slice(0, 3)
  return <section id="past-jams" className="past-section section wrap">
    <div className="section-heading"><div><p className="eyebrow">03 / {t('VAREMAD SEIKLUSED', 'PREVIOUS ADVENTURES')}</p><h2>{t('Meie tehtud.', 'We made this.')}<br /><span className="orange">{t('Sinu kord?', 'Your turn?')}</span></h2></div><p>{t('Iga jämm algab ideest ja lõpeb millegi uuega.', 'Every jam starts with an idea and ends with something new.')}<br />{t('Vaata, mis eelmistel kordadel sündis.', 'See what happened at our previous jams.')}</p></div>
    <div className="past-grid" id="jam-archive">{visible.map((jam, i) => <a className="jam-card" href={jam.url} target="_blank" rel="noopener noreferrer" key={jam.url}><div className="jam-image"><img src={jam.image} alt={jam.title} loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }} />{i === 0 && <span className="latest-badge">{t('VIIMANE JÄMM', 'LATEST JAM')}</span>}<span className="card-arrow"><FiArrowUpRight /></span></div><div className="jam-content"><p className="jam-date">{language === 'en' ? jam.date.replace(/Jaanuar|Veebruar|Aprill|Oktoober|aprill/g, match => months[match]) : jam.date}</p><h3>{jam.title}</h3><div className="jam-stats"><span><FiUsers />{jam.participants}{[100, 80].includes(jam.participants) ? '+' : ''} {t('osalejat', 'participants')}</span><span><FaGamepad />{jam.teams} {t('tiimi', 'teams')}</span></div><div className="jam-theme"><span>{t('TEEMA', 'THEME')}</span><strong>“{jam.theme}”</strong></div></div></a>)}</div>
    <div className="archive-bottom"><p>{t('Kokku', 'A total of')} <strong>{jams.length}</strong> {t('jämmi selles arhiivis. Ja lugu jätkub.', 'jams in this archive. And the story continues.')}</p><button className="button outline-button" aria-expanded={expanded} aria-controls="jam-archive" onClick={() => setExpanded(!expanded)}>{expanded ? t('Näita vähem', 'Show less') : t('Vaata kõiki jämme', 'View all jams')}{expanded ? <FiMinus /> : <FiPlus />}</button></div>
  </section>
}
