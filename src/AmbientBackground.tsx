import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

const HUES: Record<string, number> = {
  Overview: 265,
  'My Wellbeing': 320,
  Discover: 245,
  Assessments: 285,
  'Psychology in Real Life': 230,
  'Self-Care': 170,
  Journal: 300,
  Learn: 215,
  Progress: 255,
  'Get Support': 335
}

const FACES = ['front', 'back', 'right', 'left', 'top', 'bottom']

export default function AmbientBackground({ section }: { section: string }) {
  const ref = useRef<HTMLDivElement>(null)

  // Mouse parallax (skipped when the user prefers reduced motion)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
        el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="ambient"
      aria-hidden="true"
      style={{ '--ms-hue': HUES[section] ?? 265 } as CSSProperties}
    >
      <div className="amb-aurora">
        <i className="amb-blob b1" />
        <i className="amb-blob b2" />
        <i className="amb-blob b3" />
      </div>

      <div className="amb-scene">
        <div className="amb-stage">
          <div className="amb-floor" />

          <i className="amb-orb o1" />
          <i className="amb-orb o2" />
          <i className="amb-orb o3" />

          <i className="amb-ring r1" />
          <i className="amb-ring r2" />

          {['c1', 'c2', 'c3'].map(c => (
            <div key={c} className={`amb-cube ${c}`}>
              {FACES.map(f => <span key={f} className={`face ${f}`} />)}
            </div>
          ))}
        </div>
      </div>

      <div className="amb-noise" />
      <div className="amb-vignette" />
    </div>
  )
}