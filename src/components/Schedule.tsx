import { DISCORD_URL, EVENT_DATES } from '../event'

const days = [
  { date: '22', day: 'Friday', title: 'Kick-off', description: 'Hear the theme, pitch ideas with your team and start prototyping.' },
  { date: '23', day: 'Saturday', title: 'Build and playtest', description: 'Develop the game, playtest it and refine the parts that matter most.' },
  { date: '24', day: 'Sunday', title: 'Submit and showcase', description: 'Finish your build and share your game with the other teams.' },
]

export default function Schedule() {
  return (
    <section id="schedule" className="section schedule-section" aria-labelledby="schedule-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="schedule-title">The schedule</h2>
          <p><strong>{EVENT_DATES}</strong><br />Detailed timings will be announced closer to the event.</p>
        </div>
        <div className="schedule-grid">
          {days.map(({ date, day, title, description }) => (
            <article className="day-card" key={date}>
              <time className="day-date" dateTime={'2027-01-' + date}>
                <strong>{date}</strong>
                <span>January<br />{day}</span>
              </time>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="schedule-note">
          <span>Delta Centre, Narva mnt 18, Tartu and online</span>
          <a className="text-link" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Join Discord</a>
        </div>
      </div>
    </section>
  )
}
