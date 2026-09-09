import { FiCode, FiPenTool, FiHeadphones, FiLayers, FiArrowUpRight } from 'react-icons/fi'
import { useLanguage } from '../i18n'
export default function About() {
  const { t } = useLanguage()
  const roles = [
    { icon: FiCode, title: t('Kirjuta koodi.', 'Write code.'), description: t('Anna oma ideele elu. Ehita mängu loogika.', 'Bring your idea to life. Build the game’s logic.'), tag: t('PROGRAMMEERIJA', 'PROGRAMMER') },
    { icon: FiPenTool, title: t('Loo maailmu.', 'Create worlds.'), description: t('Joonista tegelasi, keskkondi ja kõike nende vahele.', 'Draw characters, environments and everything in between.'), tag: t('KUNSTNIK', 'ARTIST') },
    { icon: FiHeadphones, title: t('Leia oma heli.', 'Find your sound.'), description: t('Loo muusika ja helid, mis äratavad mängu ellu.', 'Make the music and sounds that bring a game to life.'), tag: t('HELIDISAINER', 'SOUND DESIGNER') },
    { icon: FiLayers, title: t('Mõtle mänguliselt.', 'Think playfully.'), description: t('Loo reeglid, jutusta lugu ja kujunda kogemus.', 'Create the rules, tell a story and shape the experience.'), tag: t('MÄNGUDISAINER', 'GAME DESIGNER') },
  ]
  return <section id="about" className="about-section section wrap">
    <div className="about-grid"><div className="about-image"><img src="/img/img4.jpg" alt={t('Mängujämmil osalejad koos mängu arendamas', 'Game jam participants developing a game together')} loading="lazy" /><span className="photo-label">{t('PÄRIS INIMESED. PÄRIS MÄNGUD.', 'REAL PEOPLE. REAL GAMES.')}</span><span className="sticker photo-sticker">IDEA<br />↓<br />PLAY!</span></div>
    <div className="about-copy"><p className="eyebrow">01 / {t('MIS ON MÄNGUJÄMM?', 'WHAT IS A GAME JAM?')}</p><h2>{t('Väike idee.', 'Small idea.')}<br /><span className="orange">{t('Suur seiklus.', 'Big adventure.')}</span></h2><p>{t('Kolm päeva, üks teema ja mäng, mille teed ise. Mängujämmil kohtud uute inimestega, paned kokku tiimi ning muudad idee mängitavaks mänguks.', 'Three days, one theme and a game you make yourself. At a game jam, you meet new people, team up and turn an idea into a playable game.')}</p><p>{t('Sul ei pea olema valmis ideed, tiimi ega varasemat kogemust. Tule proovima, õpi teistelt ja avasta, mida suudad luua. Oodatud on nii esimesed katsetajad kui ka kogenud mängutegijad.', 'You don’t need an idea, a team or previous experience. Come experiment, learn from others and discover what you can create. First-timers and experienced game makers are all welcome.')}</p><a className="text-link" href="https://cgvr.cs.ut.ee" target="_blank" rel="noopener noreferrer">{t('Tutvu korraldajatega', 'Meet the organisers')} <FiArrowUpRight /></a></div></div>
    <div className="roles-heading"><h3>{t('Sinu jaoks on tiimis koht.', 'There’s a place for you on the team.')}</h3><span>{t('Iga oskus loeb. Ka uudishimu.', 'Every skill counts. So does curiosity.')}</span></div>
    <div className="roles-grid">{roles.map((role, i) => <article className="role-card" key={role.tag}><div className="role-top"><role.icon /><span>0{i + 1}</span></div><p className="eyebrow">{role.tag}</p><h4>{role.title}</h4><p>{role.description}</p></article>)}</div>
  </section>
}
