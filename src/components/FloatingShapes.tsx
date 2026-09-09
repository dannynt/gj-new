import type { CSSProperties } from 'react'

// Original game-jam photo wall, with oppositely moving rows and seamless duplicate groups.
const rows = [
  ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg', 'img5.jpg', 'img10.jpg'],
  ['img4.jpg', 'img10.jpg', 'img1.jpg', 'img5.jpg', 'img2.jpg', 'img3.jpg'],
  ['img5.jpg', 'img3.jpg', 'img4.jpg', 'img2.jpg', 'img10.jpg', 'img1.jpg'],
  ['img2.jpg', 'img5.jpg', 'img1.jpg', 'img3.jpg', 'img4.jpg', 'img10.jpg'],
  ['img10.jpg', 'img1.jpg', 'img4.jpg', 'img2.jpg', 'img3.jpg', 'img5.jpg'],
  ['img3.jpg', 'img4.jpg', 'img2.jpg', 'img10.jpg', 'img5.jpg', 'img1.jpg'],
]
export default function FloatingShapes() {
  return <div className="photo-wall" aria-hidden="true">
    <div className="photo-wall-tilt">{rows.map((row, index) =>
      <div className="photo-wall-row" key={index} style={{ '--row-duration': (index % 2 ? 86 : 70) + 's', '--row-direction': index % 2 ? 'reverse' : 'normal' } as CSSProperties}>
        {[0, 1].map(copy => <div className="photo-wall-group" key={copy}>{row.map((src, i) => <div className="photo-wall-tile" key={i}><img src={'/img/' + src} alt="" decoding="async" draggable="false" /></div>)}</div>)}
      </div>
    )}</div>
    <div className="photo-wall-shade" />
    <div className="speed-lines">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--line-y': (8 + i * 12) + '%', '--line-delay': (-i * 1.7) + 's', '--line-duration': (9 + i % 3 * 3) + 's' } as CSSProperties} />)}</div>
  </div>
}
