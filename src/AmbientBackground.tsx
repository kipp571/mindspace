import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import './ambient.css'

/**
 * AmbientBackground
 * A calm, slow-moving backdrop: five drifting colour fields, a few
 * rising motes and a barely-there grain. It sits behind all content
 * (fixed, non-interactive) and only animates `transform` and `opacity`,
 * so it stays smooth and cheap.
 *
 * Usage: <AmbientBackground section={active} />
 */

type Tone = 'default' | 'calm' | 'warm' | 'bright' | 'dusk'

// Each section nudges the palette very slightly. Hues stay inside the
// MindSpace purple family so the shift is felt, not noticed.
const toneBySection: Record<string, Tone> = {
  Overview: 'default',
  'My Wellbeing': 'warm',
  Discover: 'bright',
  Assessments: 'calm',
  'Psychology in Real Life': 'dusk',
  'Self-Care': 'calm',
  Journal: 'dusk',
  Learn: 'bright',
  Progress: 'bright',
  'Get Support': 'warm'
}

// Small seeded generator so motes are stable between renders.
const seeded = (seed: number) => {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const MOTE_COUNT = 14

export default function AmbientBackground({ section = 'Overview' }: { section?: string }) {
  const [paused, setPaused] = useState(false)

  // Stop animating when the tab is hidden to save battery.
  useEffect(() => {
    const onChange = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  const motes = useMemo(() => {
    const random = seeded(42)
    return Array.from({ length: MOTE_COUNT }, (_, index) => ({
      id: index,
      style: {
        '--x': `${Math.round(random() * 100)}%`,
        '--size': `${(3 + random() * 5).toFixed(1)}px`,
        '--dur': `${Math.round(26 + random() * 26)}s`,
        '--delay': `${-Math.round(random() * 40)}s`,
        '--sway': `${Math.round(-40 + random() * 80)}px`,
        '--peak': (0.28 + random() * 0.3).toFixed(2)
      } as CSSProperties
    }))
  }, [])

  return (
    <div
      className="ambient"
      data-tone={toneBySection[section] ?? 'default'}
      data-paused={paused}
      aria-hidden="true"
    >
      <span className="ambient-orb orb-a" />
      <span className="ambient-orb orb-b" />
      <span className="ambient-orb orb-c" />
      <span className="ambient-orb orb-d" />
      <span className="ambient-orb orb-e" />

      <div className="ambient-motes">
        {motes.map(mote => (
          <span key={mote.id} className="ambient-mote" style={mote.style} />
        ))}
      </div>

      <span className="ambient-grain" />
    </div>
  )
}