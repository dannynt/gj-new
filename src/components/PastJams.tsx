import { useState } from 'react'
import { FiArrowUpRight, FiMinus, FiPlus, FiUsers } from 'react-icons/fi'
import { FaGamepad } from 'react-icons/fa'
import { pastJams } from '../data/pastJams'

export default function PastJams() {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? pastJams : pastJams.slice(0, 3)

  return (
    <section id="past-jams" className="past-section section wrap" aria-labelledby="archive-title">
      <div className="section-heading">
        <h2 id="archive-title">Past game jams</h2>
        <p>Explore the themes, games and results from previous University of Tartu jams.</p>
      </div>
      <div className="past-grid" id="jam-archive">
        {visible.map((jam, index) => (
          <a className="jam-card" href={jam.url} target="_blank" rel="noopener noreferrer" key={jam.url}>
            <div className="jam-image">
              <FaGamepad className="archive-fallback" aria-hidden="true" />
              <img src={jam.image} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true }} />
              {index === 0 && <span className="latest-badge">Latest jam</span>}
              <span className="card-arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </div>
            <div className="jam-content">
              <p className="jam-date">{jam.date}</p>
              <h3>{jam.title}</h3>
              <div className="jam-stats">
                {jam.participants && <span><FiUsers aria-hidden="true" />{jam.participants} participants</span>}
                <span><FaGamepad aria-hidden="true" />{jam.teams} teams</span>
              </div>
              <div className="jam-theme"><span>Theme</span><strong>{jam.theme}</strong></div>
            </div>
          </a>
        ))}
      </div>
      <div className="archive-bottom">
        <p>{pastJams.length} jams in the archive</p>
        <button type="button" className="button outline-button" aria-expanded={expanded}
          aria-controls="jam-archive" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer jams' : 'View all jams'}
          {expanded ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
        </button>
      </div>
    </section>
  )
}
