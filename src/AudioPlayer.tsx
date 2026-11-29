import { useEffect, useRef, useState } from 'react'
import {
  Music2, Volume2, Play, Pause, ChevronUp, ChevronDown,
  Waves, X
} from 'lucide-react'
import './audio-player.css'

const musicTracks = [
  { name: 'Finding Myself', src: '/audio/mixkit-finding-myself-993.mp3' },
  { name: 'Forest Mist Whispers', src: '/audio/mixkit-forest-mist-whispers-148.mp3' },
  { name: 'Meditation', src: '/audio/mixkit-meditation-441.mp3' },
  { name: 'Ocean of Love', src: '/audio/mixkit-ocean-of-love-1113.mp3' },
  { name: 'Relax Beat', src: '/audio/mixkit-relax-beat-292.mp3' },
]

const ambientTracks = [
  { name: 'No ambient sound', src: '' },
  { name: 'Light Rain', src: '/audio/mixkit-light-rain-loop-2393.wav' },
  { name: 'Morning Birds', src: '/audio/mixkit-morning-birds-2472.wav' },
]

export default function AudioPlayer() {
  const musicRef = useRef<HTMLAudioElement>(null)
  const ambientRef = useRef<HTMLAudioElement>(null)

  const [expanded, setExpanded] = useState(false)
  const [musicIndex, setMusicIndex] = useState(2)
  const [ambientIndex, setAmbientIndex] = useState(0)

  const [musicPlaying, setMusicPlaying] = useState(false)
  const [ambientPlaying, setAmbientPlaying] = useState(false)

  const [musicVolume, setMusicVolume] = useState(35)
  const [ambientVolume, setAmbientVolume] = useState(25)

  const currentMusic = musicTracks[musicIndex]
  const currentAmbient = ambientTracks[ambientIndex]

  useEffect(() => {
    const audio = musicRef.current
    if (!audio) return

    audio.volume = musicVolume / 100

    if (musicPlaying) {
      audio.play().catch(() => setMusicPlaying(false))
    } else {
      audio.pause()
    }
  }, [musicPlaying, musicVolume, musicIndex])

  useEffect(() => {
    const audio = ambientRef.current
    if (!audio) return

    audio.volume = ambientVolume / 100

    if (ambientPlaying && currentAmbient.src) {
      audio.play().catch(() => setAmbientPlaying(false))
    } else {
      audio.pause()
    }
  }, [ambientPlaying, ambientVolume, ambientIndex, currentAmbient.src])

  const changeAmbient = (index: number) => {
    setAmbientIndex(index)
    if (index === 0) setAmbientPlaying(false)
  }

  const stopAll = () => {
    setMusicPlaying(false)
    setAmbientPlaying(false)
  }

  return (
    <>
      <audio
        ref={musicRef}
        src={currentMusic.src}
        loop
        preload="none"
      />

      {currentAmbient.src && (
        <audio
          ref={ambientRef}
          src={currentAmbient.src}
          loop
          preload="none"
        />
      )}

      <div className={`ms-audio ${expanded ? 'is-expanded' : ''}`}>
        {expanded && (
          <div className="ms-audio-panel">
            <div className="ms-audio-heading">
              <div>
                <span className="ms-audio-eyebrow">YOUR SOUNDSPACE</span>
                <h3>Find your calm</h3>
              </div>
              <button
                className="ms-audio-close"
                onClick={() => setExpanded(false)}
                aria-label="Close audio player"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ms-audio-section">
              <div className="ms-audio-label">
                <Music2 size={17} />
                <span>Background music</span>
              </div>

              <select
                value={musicIndex}
                onChange={e => setMusicIndex(Number(e.target.value))}
                aria-label="Choose background music"
              >
                {musicTracks.map((track, index) => (
                  <option key={track.src} value={index}>
                    {track.name}
                  </option>
                ))}
              </select>

              <div className="ms-audio-controls">
                <button
                  className="ms-audio-play"
                  onClick={() => setMusicPlaying(!musicPlaying)}
                  aria-label={musicPlaying ? 'Pause music' : 'Play music'}
                >
                  {musicPlaying ? <Pause size={17} /> : <Play size={17} />}
                  {musicPlaying ? 'Pause music' : 'Play music'}
                </button>

                <div className="ms-audio-volume">
                  <Volume2 size={16} />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={musicVolume}
                    onChange={e => setMusicVolume(Number(e.target.value))}
                    aria-label="Music volume"
                  />
                </div>
              </div>
              <div className="ms-audio-volume-caption">
                Music volume · {musicVolume}%
              </div>
            </div>

            <div className="ms-audio-divider" />

            <div className="ms-audio-section">
              <div className="ms-audio-label">
                <Waves size={17} />
                <span>Nature & ambient sounds</span>
              </div>

              <select
                value={ambientIndex}
                onChange={e => changeAmbient(Number(e.target.value))}
                aria-label="Choose ambient sound"
              >
                {ambientTracks.map((track, index) => (
                  <option key={track.name} value={index}>
                    {track.name}
                  </option>
                ))}
              </select>

              <div className="ms-audio-controls">
                <button
                  className="ms-audio-play"
                  disabled={ambientIndex === 0}
                  onClick={() => setAmbientPlaying(!ambientPlaying)}
                  aria-label={ambientPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
                >
                  {ambientPlaying ? <Pause size={17} /> : <Play size={17} />}
                  {ambientPlaying ? 'Pause sound' : 'Play sound'}
                </button>

                <div className="ms-audio-volume">
                  <Volume2 size={16} />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ambientVolume}
                    onChange={e => setAmbientVolume(Number(e.target.value))}
                    aria-label="Ambient sound volume"
                  />
                </div>
              </div>
              <div className="ms-audio-volume-caption">
                Ambient volume · {ambientVolume}%
              </div>
            </div>

            <button className="ms-audio-stop" onClick={stopAll}>
              Stop all sounds
            </button>

            <p className="ms-audio-note">
              Take a moment. Breathe. There's no rush.
            </p>
          </div>
        )}

        <button
          className="ms-audio-trigger"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse sound player' : 'Open sound player'}
        >
          <span className="ms-audio-trigger-icon">
            <Music2 size={19} />
          </span>
          <span className="ms-audio-trigger-text">
            <strong>Soundspace</strong>
            <small>
              {musicPlaying || ambientPlaying ? 'Sound is playing' : 'Create your atmosphere'}
            </small>
          </span>
          {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
      </div>
    </>
  )
}