import { FiPause, FiPlay } from 'react-icons/fi'
import { useSiteMotion } from '../motion'

// Each row repeats so moving by half the track width completes one seamless loop.
const rows = [
  ['img12.jpg', 'jam-autumn-2026.webp', 'img5.jpg', 'img11.jpg', 'jam-spring-2026.jpg', 'img4.jpg'],
  ['jam-pro-2026.webp', 'img4.jpg', 'img12.jpg', 'jam-spring-2026.jpg', 'img5.jpg', 'jam-autumn-2026.webp'],
  ['img5.jpg', 'img11.jpg', 'jam-autumn-2026.webp', 'img4.jpg', 'jam-pro-2026.webp', 'img12.jpg'],
  ['jam-spring-2026.jpg', 'img12.jpg', 'jam-pro-2026.webp', 'img11.jpg', 'jam-autumn-2026.webp', 'img5.jpg'],
]

export default function FloatingShapes() {
  return (
    <div className="photo-wall" aria-hidden="true">
      <div className="photo-wall-tilt">
        {rows.map(row => (
          <div className="photo-wall-row" key={row[0]}>
            {[0, 1].map(copy => (
              <div className="photo-wall-group" key={copy}>
                {row.map(src => (
                  <img className="photo-wall-tile" key={src} src={'/img/' + src}
                    alt="" decoding="async" fetchPriority="low" draggable={false} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="photo-wall-shade" />
    </div>
  )
}

export function BackgroundMotionButton() {
  const { enabled, toggle } = useSiteMotion()
  return (
    <button className="backdrop-toggle" type="button" onClick={toggle}>
      {enabled ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
      {enabled ? 'Pause background' : 'Play background'}
    </button>
  )
}
