import { FiCode, FiPenTool, FiHeadphones, FiLayers } from 'react-icons/fi'

const roles = [
  { icon: FiCode, title: 'Programming', description: 'Build the mechanics, tools and systems that make your game work.' },
  { icon: FiPenTool, title: 'Art', description: 'Give your game a visual identity through characters, environments and animation.' },
  { icon: FiHeadphones, title: 'Sound', description: 'Set the mood with music, sound effects and audio that responds to play.' },
  { icon: FiLayers, title: 'Game design', description: 'Shape the rules, levels and story, then test how they play together.' },
]

export default function About() {
  return (
    <section id="about" className="section wrap" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-copy">
          <p className="eyebrow">ABOUT THE JAM</p>
          <h2 id="about-title">Make your <span className="inked-text">best game.</span></h2>
          <p>One weekend, one theme and a playable game made by your team. UT Pro Game Jam is a competitive game development event for experienced creators.</p>
          <p>Bring your team to the University of Tartu’s Delta Centre or join online. The theme will be revealed at the jam.</p>
          <a className="text-link" href="https://cgvr.cs.ut.ee/game-jams/" target="_blank" rel="noopener noreferrer">About UT game jams</a>
        </div>
        <figure className="about-image">
          <img src="/img/img4.jpg" alt="Participants working together at a University of Tartu game jam" loading="lazy" />
        </figure>
      </div>
      <div className="roles-grid">
        {roles.map(({ icon: Icon, title, description }) => (
          <article className="role-card" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
