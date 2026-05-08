import { useMemo } from 'react'
import { generateStars } from '../../utils/helpers'

export function StarBackground() {
  const stars = useMemo(() => generateStars(180), [])

  return (
    <div className="stars-container" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            top:    `${s.top}%`,
            left:   `${s.left}%`,
            width:  `${s.size}px`,
            height: `${s.size}px`,
            '--duration': `${s.duration}s`,
            '--delay':    `${s.delay}s`,
            opacity: s.size > 2 ? 0.9 : 0.5,
          }}
        />
      ))}
      {/* Nebula blobs */}
      <div style={{
        position: 'absolute', top: '10%', right: '15%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', left: '5%',
        width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }} />
    </div>
  )
}
