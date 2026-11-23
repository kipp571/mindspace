import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import AmbientBackground from './AmbientBackground'
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Brain, CalendarDays, Check, ChevronDown,
  CircleHelp, Clock, Compass, Heart, Home, Leaf, Menu, MessageCircle, Moon,
  NotebookPen, Phone, RotateCcw, Search, Settings, ShieldCheck, Sparkles, Sun, Target,
  Trash2, TrendingUp, X, Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Section = 'Overview' | 'My Wellbeing' | 'Discover' | 'Assessments' | 'Psychology in Real Life' | 'Self-Care' | 'Journal' | 'Learn' | 'Progress' | 'Get Support'

type CheckinRecord = {
  id: string
  date: string
  mood: string
  stress: number
  energy: number
}

type JournalEntry = {
  id: string
  date: string
  text: string
}

const loadRecords = <T,>(key: string): T[] => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) as T[] : []
  } catch {
    return []
  }
}

const saveRecords = <T,>(key: string, records: T[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(records))
    return true
  } catch {
    return false
  }
}

const formatDate = (date: string) =>
  new Date(date).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  })

const navItems: { label: Section; icon: typeof Home }[] = [
  { label: 'Overview', icon: Home },
  { label: 'My Wellbeing', icon: Heart },
  { label: 'Discover', icon: Compass },
  { label: 'Assessments', icon: Activity },
  { label: 'Psychology in Real Life', icon: Brain },
  { label: 'Self-Care', icon: Leaf },
  { label: 'Journal', icon: NotebookPen },
  { label: 'Learn', icon: BookOpen },
  { label: 'Progress', icon: TrendingUp },
  { label: 'Get Support', icon: ShieldCheck },
]

const pillars = [
  { number: '01', title: 'Awareness', detail: 'Recognise what you are experiencing.', icon: Heart, color: 'rose' },
  { number: '02', title: 'Discovery', detail: 'Explore what may be affecting you.', icon: Compass, color: 'sage' },
  { number: '03', title: 'Understanding', detail: 'Make sense of your experiences.', icon: Brain, color: 'lavender' },
  { number: '04', title: 'Management', detail: 'Find practical ways to respond.', icon: Leaf, color: 'peach' },
  { number: '05', title: 'Growth', detail: 'Reflect, learn and keep developing.', icon: TrendingUp, color: 'blue' },
]

const stressors = [
  'Academic pressure', 'Work and career', 'Finances', 'Family',
  'Relationships', 'Social life', 'Physical health',
  'My thoughts and feelings', 'Living environment', 'Life changes'
]

function App() {
  const [active, setActive] = useState<Section>('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showCheckin, setShowCheckin] = useState(false)

  const [mood, setMood] = useState('')
  const [stress, setStress] = useState(3)
  const [energy, setEnergy] = useState(3)
  const [savedCheckin, setSavedCheckin] = useState(false)

  const [checkins, setCheckins] = useState<CheckinRecord[]>(
    () => loadRecords<CheckinRecord>('mindspace-checkins')
  )

  const [journal, setJournal] = useState('')
  const [journalSaved, setJournalSaved] = useState(false)

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(
    () => loadRecords<JournalEntry>('mindspace-journal')
  )

  const [selectedStressors, setSelectedStressors] = useState<string[]>([])
  const [progressRange, setProgressRange] = useState<7 | 30>(7)

 const chooseSection = (section: Section) => {
  setActive(section)
  setSidebarOpen(false)

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}


  const toggleStressor = (item: string) => {
    setSelectedStressors(current =>
      current.includes(item)
        ? current.filter(x => x !== item)
        : [...current, item]
    )
  }

  const openCheckin = () => {
    setMood('')
    setStress(3)
    setEnergy(3)
    setSavedCheckin(false)
    setShowCheckin(true)
  }

  const saveCheckin = () => {
    if (!mood) return

    const record: CheckinRecord = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      mood,
      stress,
      energy
    }

    const updated = [record, ...checkins]
    setCheckins(updated)
    saveRecords('mindspace-checkins', updated)
    setSavedCheckin(true)
  }

  const saveJournal = () => {
    if (!journal.trim()) return

    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      text: journal.trim()
    }

    const updated = [entry, ...journalEntries]
    setJournalEntries(updated)
    saveRecords('mindspace-journal', updated)

    setJournal('')
    setJournalSaved(true)
  }

  const deleteJournalEntry = (id: string) => {
    const updated = journalEntries.filter(entry => entry.id !== id)
    setJournalEntries(updated)
    saveRecords('mindspace-journal', updated)
  }

  const renderContent = () => {
    if (active === 'Overview') return (
      <>
        <section className="welcome-panel">
          <div className="welcome-copy">
            <div className="eyebrow light"><Sparkles size={14} /> YOUR SPACE TO RESET</div>
            <h1>A little more understanding.<br /><em>A little more you.</em></h1>
            <p>Your wellbeing journey starts with noticing how you feel. There is no perfect way to begin — just start where you are.</p>
            <button className="button button-light" onClick={openCheckin}>
              Check in with yourself <ArrowRight size={16} />
            </button>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="sun-disc" />
            <div className="art-leaf leaf-one" />
            <div className="art-leaf leaf-two" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-caption">breathe<br />& begin</div>
          </div>
        </section>

        <div className="section-heading">
          <div><div className="eyebrow">YOUR DAILY SPACE</div><h2>How are you arriving today?</h2></div>
          <span className="date-label"><CalendarDays size={15} /> A moment for yourself</span>
        </div>

        <section className="quick-grid">
          <button className="quick-card mood-card" onClick={openCheckin}>
            <span className="quick-icon"><Heart size={19} /></span>
            <span className="quick-title">Daily check-in</span>
            <span className="quick-desc">Pause and notice your mood, stress and energy.</span>
            <span className="quick-link">Take a moment <ArrowRight size={15} /></span>
          </button>
          <button className="quick-card discover-card" onClick={() => chooseSection('Discover')}>
            <span className="quick-icon"><Compass size={19} /></span>
            <span className="quick-title">Explore what's on your mind</span>
            <span className="quick-desc">Understand the situations and experiences affecting you.</span>
            <span className="quick-link">Start discovering <ArrowRight size={15} /></span>
          </button>
          <button className="quick-card learn-card" onClick={() => chooseSection('Psychology in Real Life')}>
            <span className="quick-icon"><Brain size={19} /></span>
            <span className="quick-title">Psychology, made real</span>
            <span className="quick-desc">Connect psychological ideas to everyday experiences.</span>
            <span className="quick-link">Explore psychology <ArrowRight size={15} /></span>
          </button>
        </section>

        <div className="section-heading pillars-heading">
          <div><div className="eyebrow">THE MINDSPACE APPROACH</div><h2>Five ways to understand yourself</h2></div>
          <button className="text-button" onClick={() => chooseSection('Learn')}>Explore MindSpace <ArrowRight size={15} /></button>
        </div>

        <section className="pillars-grid">
          {pillars.map(pillar => {
            const Icon = pillar.icon
            return (
              <div className="pillar-card" key={pillar.title}>
                <div className={`pillar-icon ${pillar.color}`}><Icon size={20} /></div>
                <span className="pillar-number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            )
          })}
        </section>

        <section className="bottom-banner">
          <div className="banner-icon"><Leaf size={22} /></div>
          <div><h3>You don't have to figure everything out today.</h3><p>Small moments of awareness can be meaningful beginnings.</p></div>
          <button className="button button-outline" onClick={() => chooseSection('Self-Care')}>Find a small step <ArrowRight size={15} /></button>
        </section>
      </>
    )

    if (active === 'My Wellbeing') return (
      <div className="page-panel">
        <div className="eyebrow">AWARENESS</div>
        <h1>My Wellbeing</h1>
        <p className="page-intro">Make space to notice how you are feeling. Your check-ins are personal reflections, not a diagnosis.</p>

        <div className="feature-grid">
          <Feature icon={Heart} title="Daily check-in" text="Record your mood, stress and energy." action="Start a check-in" onClick={openCheckin} />
          <Feature icon={Activity} title="Emotional awareness" text="Find words for what you are experiencing and explore emotional patterns." action="Explore emotions" onClick={() => chooseSection('Discover')} />
        </div>

        <div className="section-heading">
          <div><div className="eyebrow">YOUR RECORDS</div><h2>Recent check-ins</h2></div>
        </div>

        {checkins.length === 0 ? (
          <p className="page-intro">You haven't recorded a check-in yet. Your reflections will appear here.</p>
        ) : checkins.slice(0, 5).map(record => (
          <div className="feature-card" key={record.id} style={{ marginBottom: 12 }}>
            <strong>{record.mood}</strong>
            <p>Stress: {record.stress}/5 · Energy: {record.energy}/5</p>
            <small>{formatDate(record.date)}</small>
          </div>
        ))}
      </div>
    )

    if (active === 'Discover') return <DiscoverCentre />

    if (active === 'Psychology in Real Life') return (
      <div className="page-panel">
        <div className="eyebrow">UNDERSTANDING</div>
        <h1>Psychology in Real Life</h1>
        <p className="page-intro">Explore established psychological theories through relatable situations, reflection and practical learning.</p>

        <div className="theory-list">
          <Theory title="Cognitive behavioural theory" contributor="Aaron Beck and CBT traditions" detail="Explore how thoughts, emotions and behaviours can interact." tag="Thoughts & emotions" />
          <Theory title="Attachment theory" contributor="John Bowlby and Mary Ainsworth" detail="Understand emotional security, closeness and relationship expectations." tag="Relationships" />
          <Theory title="Social comparison theory" contributor="Leon Festinger" detail="Explore how comparing ourselves with others can shape self-evaluation." tag="Self-esteem" />
          <Theory title="Transactional model of stress and coping" contributor="Richard Lazarus and Susan Folkman" detail="Understand why people may respond differently to similar stressful situations." tag="Stress & coping" />
          <Theory title="Self-efficacy theory" contributor="Albert Bandura" detail="Explore how belief in your ability can influence action and persistence." tag="Motivation" />
        </div>

        <p className="disclaimer">These learning resources are educational. They do not diagnose conditions or replace professional care.</p>
      </div>
    )

   if (active === 'Self-Care') return <SelfCareCentre />

    if (active === 'Journal') return (
      <div className="page-panel">
        <div className="eyebrow">REFLECTION</div>
        <h1>Your private journal</h1>
        <p className="page-intro">A quiet place to put your thoughts into words. Write as much or as little as you like.</p>

        <div className="journal-card">
          <label htmlFor="journal">What has been occupying your mind today?</label>
          <textarea
            id="journal"
            value={journal}
            onChange={e => { setJournal(e.target.value); setJournalSaved(false) }}
            placeholder="Start wherever you are..."
            rows={8}
          />
          <div className="journal-footer">
            <span>Saved privately in this browser.</span>
            <button className="button button-primary" disabled={!journal.trim()} onClick={saveJournal}>
              Save reflection <Check size={15} />
            </button>
          </div>
          {journalSaved && <p className="success-note">Your reflection has been saved.</p>}
        </div>

        <div className="section-heading">
          <div><div className="eyebrow">YOUR WRITING</div><h2>Previous reflections</h2></div>
        </div>

        {journalEntries.length === 0 ? (
          <p className="page-intro">Your saved reflections will appear here.</p>
        ) : journalEntries.map(entry => (
          <div className="feature-card" key={entry.id} style={{ marginBottom: 14 }}>
            <small>{formatDate(entry.date)}</small>
            <p style={{ whiteSpace: 'pre-wrap', marginTop: 12 }}>{entry.text}</p>
            <button className="text-button" onClick={() => deleteJournalEntry(entry.id)}>Delete reflection</button>
          </div>
        ))}
      </div>
    )

    if (active === 'Progress') {
      const cutoff = new Date()
      cutoff.setDate(cutoff.getDate() - progressRange)

      const filtered = checkins.filter(
        record => new Date(record.date) >= cutoff
      )

      const chronological = [...filtered].reverse()

      const average = (values: number[]) =>
        values.length
          ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)
          : '—'

      const moods = [
        { name: 'Good', emoji: '😊' },
        { name: 'Okay', emoji: '🙂' },
        { name: 'Neutral', emoji: '😐' },
        { name: 'Low', emoji: '😟' },
        { name: 'Difficult', emoji: '😣' }
      ]

      const moodCounts = moods.map(m => ({
        ...m,
        count: filtered.filter(r => r.mood === m.name).length
      }))

      const maxMood = Math.max(1, ...moodCounts.map(m => m.count))

      const stressAverage = average(filtered.map(r => r.stress))
      const energyAverage = average(filtered.map(r => r.energy))

      // PERSONALised INSIGHT CALCULATIONS

      const recentRecords = filtered.slice(0, 3)
      const previousRecords = filtered.slice(3, 6)

      const numericAverage = (values: number[]) =>
        values.length
          ? values.reduce((a, b) => a + b, 0) / values.length
          : 0

      const recentStress = numericAverage(recentRecords.map(r => r.stress))
      const previousStress = numericAverage(previousRecords.map(r => r.stress))

      const recentEnergy = numericAverage(recentRecords.map(r => r.energy))
      const previousEnergy = numericAverage(previousRecords.map(r => r.energy))

      const moodScores: Record<string, number> = {
        Good: 5,
        Okay: 4,
        Neutral: 3,
        Low: 2,
        Difficult: 1
      }

      const recentMood = numericAverage(
        recentRecords.map(r => moodScores[r.mood] ?? 3)
      )

      const previousMood = numericAverage(
        previousRecords.map(r => moodScores[r.mood] ?? 3)
      )

      const insights: { title: string; message: string; icon: string }[] = []

      if (filtered.length >= 4) {
        if (recentStress <= previousStress - 0.5) {
          insights.push({
            title: 'Stress appears to be easing',
            message: 'Your three most recent check-ins show lower reported stress than the preceding check-ins. Consider which habits or circumstances may be helping.',
            icon: '🌿'
          })
        } else if (recentStress >= previousStress + 0.5) {
          insights.push({
            title: 'Your stress has been higher recently',
            message: 'Your recent check-ins show higher reported stress. Consider taking a manageable break, identifying current pressures and speaking with someone you trust.',
            icon: '💜'
          })
        }

        if (recentEnergy >= previousEnergy + 0.5) {
          insights.push({
            title: 'Your energy is improving',
            message: 'Your recent check-ins show higher energy levels. Notice whether rest, routines or daily activities might be supporting you.',
            icon: '☀️'
          })
        } else if (recentEnergy <= previousEnergy - 0.5) {
          insights.push({
            title: 'Your energy has been lower recently',
            message: 'Consider making room for rest, regular meals, hydration and manageable activities. If low energy persists or concerns you, consider professional advice.',
            icon: '🌙'
          })
        }

        if (recentMood >= previousMood + 0.5) {
          insights.push({
            title: 'Your recorded mood has improved',
            message: 'Your recent mood ratings are more positive than your earlier ratings. Reflect on what may have contributed to this change.',
            icon: '🌸'
          })
        } else if (recentMood <= previousMood - 0.5) {
          insights.push({
            title: 'Your recorded mood has been lower',
            message: 'Your recent mood ratings are less positive than your earlier ratings. Give yourself space to reflect and consider reaching out for support.',
            icon: '💗'
          })
        }
      }

      if (insights.length === 0) {
        insights.push({
          title: filtered.length >= 4
            ? 'Your recent patterns look relatively steady'
            : 'Your personal insights are developing',
          message: filtered.length >= 4
            ? 'Your recent check-ins do not show a marked change in mood, stress or energy compared with the previous records. Keep checking in to understand your experiences over time.'
            : 'Record at least four check-ins to begin comparing your recent experiences with earlier ones. Every check-in helps build a clearer picture.',
          icon: '✨'
        })
      }

      const recommendations: { title: string; text: string; icon: string }[] = []

      if (Number(stressAverage) >= 4) {
        recommendations.push({
          title: 'Make space to decompress',
          text: 'Try five minutes of slow breathing, a quiet walk or a short break away from demanding tasks.',
          icon: '🌿'
        })
      }

      if (energyAverage !== '—' && Number(energyAverage) <= 2) {
        recommendations.push({
          title: 'Give yourself permission to rest',
          text: 'Consider a manageable routine, enough rest, hydration and regular meals. Avoid putting unnecessary pressure on yourself.',
          icon: '🌙'
        })
      }

      if (filtered.some(r => r.mood === 'Low' || r.mood === 'Difficult')) {
        recommendations.push({
          title: 'Make room for your feelings',
          text: 'Try writing down what has been on your mind or talking with someone you trust. You do not have to work through everything alone.',
          icon: '💗'
        })
      }

      if (recommendations.length === 0) {
        recommendations.push({
          title: 'Keep building positive habits',
          text: 'Continue checking in, making time for activities you enjoy and maintaining routines that support your wellbeing.',
          icon: '☀️'
        })
      }

      const activityByDay = Array.from({ length: 7 }, (_, index) => {
        const day = new Date()
        day.setHours(0, 0, 0, 0)
        day.setDate(day.getDate() - (6 - index))

        const count = checkins.filter(r => {
          const recordDay = new Date(r.date)
          return recordDay.toDateString() === day.toDateString()
        }).length

        return {
          label: day.toLocaleDateString(undefined, { weekday: 'short' }),
          count
        }
      })

      const maxActivity = Math.max(1, ...activityByDay.map(d => d.count))

      return (
        <div className="page-panel">
          <div className="eyebrow">GROWTH & REFLECTION</div>
          <h1>Your wellbeing journey</h1>
          <p className="page-intro">
            Your personal dashboard helps you notice patterns in your recorded
            experiences. These numbers are reflections, not a diagnosis.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            margin: '24px 0'
          }}>
            <h2 style={{ margin: 0 }}>Your overview</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              {[7, 30].map(days => (
                <button
                  key={days}
                  onClick={() => setProgressRange(days as 7 | 30)}
                  className={`button ${progressRange === days ? 'button-primary' : 'button-outline'}`}
                >
                  {days} days
                </button>
              ))}
            </div>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon"><CalendarDays size={20} /></div>
              <h3>Check-ins</h3>
              <h2>{filtered.length}</h2>
              <p>In the selected period</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Activity size={20} /></div>
              <h3>Average stress</h3>
              <h2>{stressAverage}{stressAverage !== '—' ? '/5' : ''}</h2>
              <p>Lower values indicate lower reported stress</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Zap size={20} /></div>
              <h3>Average energy</h3>
              <h2>{energyAverage}{energyAverage !== '—' ? '/5' : ''}</h2>
              <p>Your reported energy level</p>
            </div>
          </div>

          {filtered.length > 0 && (
            <>
              <div className="section-heading" style={{ marginTop: 32 }}>
                <div>
                  <div className="eyebrow">YOUR PERSONAL REFLECTION</div>
                  <h2>Insights from your check-ins</h2>
                </div>
                <Sparkles size={22} />
              </div>

              <div className="feature-grid">
                {insights.map((insight, index) => (
                  <div className="feature-card" key={index}>
                    <div style={{ fontSize: 27, marginBottom: 12 }}>
                      {insight.icon}
                    </div>
                    <h3>{insight.title}</h3>
                    <p>{insight.message}</p>
                  </div>
                ))}
              </div>

              <div className="section-heading" style={{ marginTop: 32 }}>
                <div>
                  <div className="eyebrow">SMALL STEPS MATTER</div>
                  <h2>Suggestions for you</h2>
                </div>
                <Heart size={22} />
              </div>

              <div className="feature-grid">
                {recommendations.map((item, index) => (
                  <div className="feature-card" key={index}>
                    <div style={{ fontSize: 27, marginBottom: 12 }}>
                      {item.icon}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <button
                      className="text-button"
                      onClick={() => chooseSection('Self-Care')}
                    >
                      Explore self-care <ArrowRight size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {filtered.length === 0 ? (
            <div className="coming-card" style={{ marginTop: 24 }}>
              <div className="coming-icon"><Heart size={25} /></div>
              <h3>No check-ins in this period yet</h3>
              <p>Complete a mood check-in to start building your wellbeing dashboard.</p>
              <button className="button button-primary" onClick={openCheckin}>
                Start a check-in
              </button>
            </div>
          ) : (
            <>
              <div className="section-heading" style={{ marginTop: 32 }}>
                <div>
                  <div className="eyebrow">EMOTIONAL AWARENESS</div>
                  <h2>Your mood distribution</h2>
                </div>
              </div>

              <div className="feature-card">
                {moodCounts.map(item => (
                  <div key={item.name} style={{ marginBottom: 18 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 7
                    }}>
                      <span>{item.emoji} {item.name}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div style={{
                      height: 10,
                      background: '#eee7f5',
                      borderRadius: 20,
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${item.count / maxMood * 100}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #9874c3, #68449a)',
                        borderRadius: 20,
                        transition: 'width 0.4s ease'
                      }} />
                    </div>
                  </div>
                ))}
                <small>Number of times each mood was recorded.</small>
              </div>

              <div className="section-heading" style={{ marginTop: 32 }}>
                <div>
                  <div className="eyebrow">DAILY ACTIVITY</div>
                  <h2>Your check-in activity</h2>
                </div>
              </div>

              <div className="feature-card">
                <div style={{
                  display: 'flex',
                  alignItems: 'end',
                  justifyContent: 'space-around',
                  gap: 12,
                  height: 160,
                  paddingTop: 15
                }}>
                  {activityByDay.map(day => (
                    <div key={day.label} style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'end',
                      height: '100%',
                      gap: 8
                    }}>
                      <strong style={{ fontSize: 12 }}>{day.count}</strong>
                      <div style={{
                        width: '100%',
                        maxWidth: 36,
                        height: `${Math.max(5, day.count / maxActivity * 100)}%`,
                        background: 'linear-gradient(180deg, #b69bd6, #7953a8)',
                        borderRadius: '7px 7px 2px 2px',
                        transition: 'height 0.4s ease'
                      }} />
                      <small>{day.label}</small>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: 15 }}>
                  Your daily check-ins over the last seven days.
                </p>
              </div>

              <div className="section-heading" style={{ marginTop: 32 }}>
                <div>
                  <div className="eyebrow">YOUR WELLBEING PATTERNS</div>
                  <h2>Stress and energy history</h2>
                </div>
              </div>

              <div className="feature-card">
                {chronological.slice(-10).map(record => (
                  <div key={record.id} style={{
                    padding: '15px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8
                    }}>
                      <strong>{record.mood}</strong>
                      <small>{new Date(record.date).toLocaleDateString()}</small>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      marginTop: 12
                    }}>
                      <small style={{ width: 55 }}>Stress</small>
                      <div style={{
                        flex: 1,
                        height: 9,
                        background: '#eee7f5',
                        borderRadius: 20,
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${record.stress * 20}%`,
                          height: '100%',
                          background: '#9874c3',
                          borderRadius: 20
                        }} />
                      </div>
                      <strong>{record.stress}/5</strong>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      marginTop: 9
                    }}>
                      <small style={{ width: 55 }}>Energy</small>
                      <div style={{
                        flex: 1,
                        height: 9,
                        background: '#eee7f5',
                        borderRadius: 20,
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${record.energy * 20}%`,
                          height: '100%',
                          background: '#7953a8',
                          borderRadius: 20
                        }} />
                      </div>
                      <strong>{record.energy}/5</strong>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="disclaimer" style={{ marginTop: 24 }}>
            These summaries describe only the check-ins you have recorded.
            They do not establish causes, predict mental health conditions
            or replace professional assessment.
          </p>
        </div>
      )
    }

    if (active === 'Assessments') return <AssessmentCentre />

    if (active === 'Learn') return <ComingSoon title="The learning library" eyebrow="KNOWLEDGE" description="Explore accessible, evidence-informed information about stress, anxiety, depression, sleep, relationships, emotional wellbeing and when to seek professional support." />

    if (active === 'Get Support') return (
      <div className="page-panel">
        <div className="eyebrow">YOU DON'T HAVE TO DO IT ALONE</div>
        <h1>Support is part of wellbeing.</h1>
        <p className="page-intro">Self-help is not enough for every situation. Reaching out to a qualified professional or someone you trust can be an important step.</p>
        <div className="support-card">
          <ShieldCheck size={26} />
          <div>
            <h3>Are you or someone else in immediate danger?</h3>
            <p>Contact local emergency services or go to the nearest emergency department. If possible, stay with a trusted person while seeking help.</p>
          </div>
        </div>
        <div className="soft-callout">
          <Heart size={20} />
          <div>
            <strong>Finding professional support</strong>
            <p>MindSpace will include a verified directory of psychologists, psychiatrists, counsellors, mental health nurses and relevant support services. Directory details will be added only after verification.</p>
          </div>
        </div>
      </div>
    )

    return <ComingSoon title={active} eyebrow="MINDSPACE" description="This part of your MindSpace experience is being prepared." />
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Brain size={21} /></div>
          <div><strong>mindspace</strong><span>YOUR WELLNESS COMPANION</span></div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>

        <div className="sidebar-label">YOUR SPACE</div>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                onClick={() => chooseSection(item.label)}
                className={`nav-item ${active === item.label ? 'active' : ''}`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.label === 'Get Support' && <span className="nav-dot" />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="privacy-mini">
            <ShieldCheck size={17} />
            <div><strong>Your space, your pace.</strong><span>Your reflections are personal.</span></div>
          </div>
          <button className="nav-item settings-item" onClick={() => chooseSection('Overview')}>
            <Settings size={18} /><span>Settings</span>
          </button>
          <div className="profile-mini">
            <div className="avatar">M</div>
            <div><strong>My MindSpace</strong><span>Personal space</span></div>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumb">MindSpace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Search"><Search size={18} /></button>
            <button className="help-button" onClick={() => chooseSection('Get Support')}>
              <CircleHelp size={17} /><span>Need support?</span>
            </button>
            <div className="top-avatar">M</div>
          </div>
        </header>

        <div className="content-wrap">
  <AmbientBackground section={active} />

  {renderContent()}

  <footer className="footer">
    <span>MindSpace</span>
    <span>Understand your mind. Reclaim your balance.</span>
    <span>Educational support · Not a substitute for professional care</span>
  </footer>
</div>
      </main>

      {showCheckin && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setShowCheckin(false)
          }}
        >
          <div className="checkin-modal" role="dialog" aria-modal="true" aria-labelledby="checkin-title">
            <div className="modal-top">
              <div>
                <div className="eyebrow">AWARENESS · 2–3 MINUTES</div>
                <h2 id="checkin-title">How are you feeling?</h2>
                <p>There are no right or wrong answers. Check in with yourself.</p>
              </div>
              <button className="icon-button" onClick={() => setShowCheckin(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            {savedCheckin ? (
              <div className="checkin-success">
                <div className="success-icon"><Check size={28} /></div>
                <h3>Thank you for checking in.</h3>
                <p>Your reflection has been saved. You can view it in My Wellbeing and Progress.</p>
                <button className="button button-primary" onClick={() => setShowCheckin(false)}>Done</button>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label>What best describes your mood right now?</label>
                  <div className="mood-options">
                    {[
                      { e: '😊', t: 'Good' },
                      { e: '🙂', t: 'Okay' },
                      { e: '😐', t: 'Neutral' },
                      { e: '😟', t: 'Low' },
                      { e: '😣', t: 'Difficult' }
                    ].map(m => (
                      <button
                        key={m.t}
                        className={`mood-option ${mood === m.t ? 'chosen' : ''}`}
                        onClick={() => setMood(m.t)}
                      >
                        <span>{m.e}</span><small>{m.t}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <Scale label="How would you describe your stress?" value={stress} onChange={setStress} left="Low" right="High" />
                <Scale label="How is your energy today?" value={energy} onChange={setEnergy} left="Very low" right="High" />

                <div className="modal-note">Your answers are reflections, not a clinical assessment. You can skip any question.</div>

                <button className="button button-primary modal-submit" disabled={!mood} onClick={saveCheckin}>
                  Save check-in <ArrowRight size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}



type AssessmentId = 'phq9' | 'gad7' | 'stress' | 'who5'

type AssessmentQuestion = {
  question: string
  reverse?: boolean
}

type AssessmentDefinition = {
  id: AssessmentId
  title: string
  subtitle: string
  description: string
  timeframe: string
  questions: AssessmentQuestion[]
  options: { label: string; value: number }[]
}

type AssessmentRecord = {
  id: string
  assessmentId: AssessmentId
  title: string
  score: number
  maximum: number
  interpretation: string
  date: string
  answers: number[]
}

/* ---------------------------------------------------------------------
   Helpers (self-contained, so no outside imports are required)
--------------------------------------------------------------------- */

const STORAGE_KEY = 'mindspace-assessments'

// Date-only formatter for assessments (the app's formatDate above also shows the time)
const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

/* ---------------------------------------------------------------------
   Support numbers shown when someone reports thoughts of self-harm.
   Verified June 2026, but hours and services change: please re-check
   these before you launch, and update this list as needed.
--------------------------------------------------------------------- */

const CRISIS_RESOURCES: { name: string; detail: string; display: string; tel: string }[] = [
  { name: 'Kenya Red Cross', detail: 'Toll-free helpline', display: '1199', tel: '1199' },
  { name: 'Befrienders Kenya', detail: 'Emotional support and suicide prevention. Check current hours.', display: '+254 722 178 177', tel: '+254722178177' },
  { name: 'Emergency services', detail: 'If you are in immediate danger', display: '999 or 112', tel: '999' }
]

/* ---------------------------------------------------------------------
   Assessment content (unchanged)
--------------------------------------------------------------------- */

const frequencyOptions = [
  { label: 'Not at all', value: 0 },
  { label: 'Several days', value: 1 },
  { label: 'More than half the days', value: 2 },
  { label: 'Nearly every day', value: 3 }
]

const assessmentDefinitions: AssessmentDefinition[] = [
  {
    id: 'phq9',
    title: 'Depression Screening',
    subtitle: 'PHQ-9',
    description: 'Reflect on how you have been feeling and whether certain experiences have affected your daily life.',
    timeframe: 'Over the last 2 weeks',
    options: frequencyOptions,
    questions: [
      { question: 'Little interest or pleasure in doing things?' },
      { question: 'Feeling down, depressed or hopeless?' },
      { question: 'Trouble falling or staying asleep, or sleeping too much?' },
      { question: 'Feeling tired or having little energy?' },
      { question: 'Poor appetite or overeating?' },
      { question: 'Feeling bad about yourself, or that you are a failure or have let yourself or your family down?' },
      { question: 'Trouble concentrating on things, such as reading or watching television?' },
      { question: 'Moving or speaking so slowly that other people could have noticed? Or the opposite, being so restless that you have been moving around more than usual?' },
      { question: 'Thoughts that you would be better off dead or of hurting yourself in some way?' }
    ]
  },
  {
    id: 'gad7',
    title: 'Anxiety Screening',
    subtitle: 'GAD-7',
    description: 'Explore how often you have experienced anxiety-related thoughts, feelings and physical restlessness.',
    timeframe: 'Over the last 2 weeks',
    options: frequencyOptions,
    questions: [
      { question: 'Feeling nervous, anxious or on edge?' },
      { question: 'Not being able to stop or control worrying?' },
      { question: 'Worrying too much about different things?' },
      { question: 'Trouble relaxing?' },
      { question: 'Being so restless that it is hard to sit still?' },
      { question: 'Becoming easily annoyed or irritable?' },
      { question: 'Feeling afraid as if something awful might happen?' }
    ]
  },
  {
    id: 'who5',
    title: 'Emotional Wellbeing',
    subtitle: 'WHO-5',
    description: 'Think about your recent experiences of positive mood, calmness, energy and interest in everyday life.',
    timeframe: 'Over the last 2 weeks',
    options: [
      { label: 'At no time', value: 0 },
      { label: 'Some of the time', value: 1 },
      { label: 'Less than half the time', value: 2 },
      { label: 'More than half the time', value: 3 },
      { label: 'Most of the time', value: 4 },
      { label: 'All of the time', value: 5 }
    ],
    questions: [
      { question: 'I have felt cheerful and in good spirits.' },
      { question: 'I have felt calm and relaxed.' },
      { question: 'I have felt active and vigorous.' },
      { question: 'I woke up feeling fresh and rested.' },
      { question: 'My daily life has been filled with things that interest me.' }
    ]
  },
  {
    id: 'stress',
    title: 'Perceived Stress Check',
    subtitle: 'MindSpace Reflection',
    description: 'Explore how manageable or overwhelming different aspects of your life have felt recently.',
    timeframe: 'Over the last month',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very often', value: 4 }
    ],
    questions: [
      { question: 'I have felt overwhelmed by my daily responsibilities.' },
      { question: 'I have struggled to find enough time for everything I need to do.' },
      { question: 'I have found it difficult to switch off from my worries.' },
      { question: 'I have felt that several demands in my life were happening at once.' },
      { question: 'I have found it difficult to manage unexpected changes.' },
      { question: 'I have felt that my responsibilities were beyond what I could comfortably manage.' },
      { question: 'I have struggled to make time for rest and activities I enjoy.' },
      { question: 'I have felt mentally or emotionally drained by daily demands.' }
    ]
  }
]

const assessmentInterpretation = (
  id: AssessmentId,
  score: number
): { level: string; message: string; recommendation: string } => {
  if (id === 'phq9') {
    if (score <= 4) return {
      level: 'Minimal depressive symptoms',
      message: 'Your responses indicate few depressive symptoms during the period assessed.',
      recommendation: 'Continue supporting your wellbeing through healthy routines, meaningful activities and social connection.'
    }
    if (score <= 9) return {
      level: 'Mild depressive symptoms',
      message: 'Your responses suggest some depressive symptoms that may be worth monitoring.',
      recommendation: 'Consider maintaining a regular routine, gentle physical activity, adequate rest and talking with someone you trust. Seek professional advice if symptoms persist or affect daily life.'
    }
    if (score <= 14) return {
      level: 'Moderate depressive symptoms',
      message: 'Your responses suggest a level of depressive symptoms that deserves attention.',
      recommendation: 'Consider arranging a conversation with a qualified mental health professional for further assessment and support.'
    }
    if (score <= 19) return {
      level: 'Moderately severe depressive symptoms',
      message: 'Your responses indicate a considerable level of depressive symptoms.',
      recommendation: 'We encourage you to arrange a professional mental health assessment soon. You deserve support, and effective care is available.'
    }
    return {
      level: 'Severe depressive symptoms',
      message: 'Your responses indicate a high level of depressive symptoms.',
      recommendation: 'Please seek a prompt assessment from a qualified mental health professional. If you feel unsafe or might harm yourself, seek immediate emergency assistance.'
    }
  }

  if (id === 'gad7') {
    if (score <= 4) return {
      level: 'Minimal anxiety symptoms',
      message: 'Your responses indicate few anxiety symptoms during the assessed period.',
      recommendation: 'Continue making time for rest, activities you enjoy and supportive relationships.'
    }
    if (score <= 9) return {
      level: 'Mild anxiety symptoms',
      message: 'Your responses suggest some anxiety symptoms.',
      recommendation: 'Try relaxation exercises, identifying sources of worry and maintaining supportive daily routines. Consider professional advice if symptoms persist.'
    }
    if (score <= 14) return {
      level: 'Moderate anxiety symptoms',
      message: 'Your responses indicate anxiety symptoms that may be affecting your wellbeing.',
      recommendation: 'Consider speaking with a qualified healthcare or mental health professional about your experiences.'
    }
    return {
      level: 'Severe anxiety symptoms',
      message: 'Your responses indicate a high level of anxiety symptoms.',
      recommendation: 'Arrange a professional assessment to explore appropriate support and treatment options.'
    }
  }

  if (id === 'who5') {
    const percentage = score * 4
    if (percentage > 50) return {
      level: 'Positive reported wellbeing',
      message: 'Your responses suggest generally positive emotional wellbeing during the assessed period.',
      recommendation: 'Continue nurturing activities, relationships and routines that contribute positively to your wellbeing.'
    }
    return {
      level: 'Lower reported wellbeing',
      message: 'Your responses suggest that your emotional wellbeing may benefit from further attention. A score of 50 or below can indicate the need for additional evaluation.',
      recommendation: 'Consider speaking with a qualified healthcare professional, particularly if low mood, reduced energy or loss of interest has been persistent.'
    }
  }

  if (score <= 8) return {
    level: 'Lower reported stress',
    message: 'Your answers suggest that you have experienced relatively manageable levels of stress across these reflection areas.',
    recommendation: 'Continue maintaining helpful routines, supportive relationships and time for rest.'
  }
  if (score <= 20) return {
    level: 'Moderate reported stress',
    message: 'Your answers suggest that some areas of daily life may be creating noticeable pressure.',
    recommendation: 'Identify your main stressors, prioritise manageable tasks and make time for relaxation and support.'
  }
  return {
    level: 'Higher reported stress',
    message: 'Your answers suggest that daily demands may have been feeling particularly overwhelming.',
    recommendation: 'Consider speaking with someone you trust or a qualified professional. Explore practical ways to reduce demands and protect time for recovery.'
  }
}

/* ---------------------------------------------------------------------
   Display config: cards and score bands
--------------------------------------------------------------------- */

const assessmentMeta: Record<AssessmentId, {
  icon: LucideIcon
  tag: string
  blurb: string
  duration: string
  tone: string
  toneFg: string
}> = {
  phq9: {
    icon: Heart,
    tag: 'PHQ-9',
    blurb: 'Explore changes in mood, interest, sleep and energy.',
    duration: '9 questions · 2–3 min',
    tone: '#F8EAF2',
    toneFg: '#B0568F'
  },
  gad7: {
    icon: Brain,
    tag: 'GAD-7',
    blurb: 'Reflect on worry, nervousness, restlessness and tension.',
    duration: '7 questions · 2 min',
    tone: '#EEE8FA',
    toneFg: '#7A58B5'
  },
  stress: {
    icon: Activity,
    tag: 'MindSpace reflection',
    blurb: 'See how manageable or overwhelming daily demands have felt.',
    duration: '8 questions · 3 min',
    tone: '#F5EAFB',
    toneFg: '#9A62C0'
  },
  who5: {
    icon: Sun,
    tag: 'WHO-5',
    blurb: 'Reflect on positive mood, calm, energy and interest in life.',
    duration: '5 questions · 2 min',
    tone: '#EAEFFA',
    toneFg: '#6B7FB8'
  }
}

// Score ranges for the "where you are" scale (WHO-5 is shown as a percentage)
const scoreBands: Record<AssessmentId, { from: number; to: number }[]> = {
  phq9: [{ from: 0, to: 4 }, { from: 5, to: 9 }, { from: 10, to: 14 }, { from: 15, to: 19 }, { from: 20, to: 27 }],
  gad7: [{ from: 0, to: 4 }, { from: 5, to: 9 }, { from: 10, to: 14 }, { from: 15, to: 21 }],
  who5: [{ from: 0, to: 50 }, { from: 51, to: 100 }],
  stress: [{ from: 0, to: 8 }, { from: 9, to: 20 }, { from: 21, to: 32 }]
}

const bandShades = ['#EDE6FA', '#D9C9F5', '#BFA3EC', '#9C74DC', '#6846A0']

/* ---------------------------------------------------------------------
   Small visual components
--------------------------------------------------------------------- */

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return undefined
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

function ScoreRing({ score, maximum }: { score: number; maximum: number }) {
  const [filled, setFilled] = useState(false)
  const shown = useCountUp(score)

  useEffect(() => {
    const timer = window.setTimeout(() => setFilled(true), 90)
    return () => window.clearTimeout(timer)
  }, [])

  const radius = 54
  const circumference = 2 * Math.PI * radius
  const fraction = Math.min(score / maximum, 1)

  return (
    <div className="ac-ring" role="img" aria-label={`Score ${score} out of ${maximum}`}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <defs>
          <linearGradient id="acRingGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B99BF0" />
            <stop offset="100%" stopColor="#6846A0" />
          </linearGradient>
        </defs>
        <circle className="ac-ring-track" cx="64" cy="64" r={radius} />
        <circle
          className="ac-ring-bar"
          cx="64"
          cy="64"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={filled ? circumference * (1 - fraction) : circumference}
        />
      </svg>
      <div className="ac-ring-center">
        <strong>{shown}</strong>
        <span>of {maximum}</span>
      </div>
    </div>
  )
}

function ScoreScale({ id, score, maximum }: { id: AssessmentId; score: number; maximum: number }) {
  const bands = scoreBands[id]
  const position = ((score + 0.5) / (maximum + 1)) * 100

  return (
    <div className="ac-scale" aria-hidden="true">
      <div className="ac-scale-bar">
        {bands.map((band, index) => {
          const shade = bandShades[Math.round((index * (bandShades.length - 1)) / Math.max(bands.length - 1, 1))]
          return (
            <div
              key={band.from}
              className="ac-scale-seg"
              style={{ flex: band.to - band.from + 1, background: shade }}
            />
          )
        })}
        <div className="ac-marker" style={{ left: `${Math.min(position, 97)}%` }}>
          <span>You</span>
        </div>
      </div>
      <div className="ac-scale-ticks">
        {bands.map(band => (
          <span key={band.from} style={{ flex: band.to - band.from + 1 }}>
            {band.from}–{band.to}
          </span>
        ))}
      </div>
    </div>
  )
}

function Sparkline({ values, maximum }: { values: number[]; maximum: number }) {
  if (values.length < 2) return null

  const width = 84
  const height = 28
  const pad = 3
  const points = values.map((value, index) => [
    pad + (index / (values.length - 1)) * (width - pad * 2),
    height - pad - (value / maximum) * (height - pad * 2)
  ])
  const [lastX, lastY] = points[points.length - 1]

  return (
    <svg className="ac-spark" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline points={points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} />
      <circle cx={lastX} cy={lastY} r="2.8" />
    </svg>
  )
}

function SupportResources() {
  return (
    <div className="ac-resources">
      {CRISIS_RESOURCES.map(resource => (
        <a key={resource.name} className="ac-resource" href={`tel:${resource.tel}`}>
          <span className="ac-resource-icon"><Phone size={17} /></span>
          <span className="ac-resource-text">
            <strong>{resource.name}</strong>
            <small>{resource.detail}</small>
          </span>
          <span className="ac-resource-number">{resource.display}</span>
        </a>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------------
   Main component
--------------------------------------------------------------------- */

function AssessmentCentre() {
  const [selected, setSelected] = useState<AssessmentId | null>(null)
  const [answers, setAnswers] = useState<(number | undefined)[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'back'>('next')
  const [autoAdvance, setAutoAdvance] = useState(true)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [result, setResult] = useState<AssessmentRecord | null>(null)
  const [history, setHistory] = useState<AssessmentRecord[]>(() =>
    loadRecords<AssessmentRecord>(STORAGE_KEY)
  )
  const [filter, setFilter] = useState<AssessmentId | 'all'>('all')
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)

  const advanceTimer = useRef<number | undefined>(undefined)
  const questionRef = useRef<HTMLHeadingElement>(null)

  const assessment = assessmentDefinitions.find(item => item.id === selected)

  const clearAdvanceTimer = () => window.clearTimeout(advanceTimer.current)
  useEffect(() => clearAdvanceTimer, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const startAssessment = (id: AssessmentId) => {
    clearAdvanceTimer()
    setSelected(id)
    setAnswers([])
    setQuestionIndex(0)
    setDirection('next')
    setResult(null)
    setConfirmLeave(false)
    scrollToTop()
  }

  const returnToCentre = () => {
    clearAdvanceTimer()
    setSelected(null)
    setAnswers([])
    setQuestionIndex(0)
    setResult(null)
    setConfirmLeave(false)
    scrollToTop()
  }

  const requestExit = () => {
    if (answers.some(answer => answer !== undefined)) setConfirmLeave(true)
    else returnToCentre()
  }

  const goNext = () => {
    if (!assessment) return
    clearAdvanceTimer()
    setDirection('next')
    setQuestionIndex(index => Math.min(index + 1, assessment.questions.length - 1))
  }

  const goBack = () => {
    clearAdvanceTimer()
    setDirection('back')
    setQuestionIndex(index => Math.max(index - 1, 0))
  }

  const answerQuestion = (value: number) => {
    if (!assessment) return
    clearAdvanceTimer()

    const updated = [...answers]
    updated[questionIndex] = value
    setAnswers(updated)

    // Move on automatically, except on the last question so the person
    // can read any safety message and choose when to see results.
    const isLast = questionIndex === assessment.questions.length - 1
    if (autoAdvance && !isLast) {
      advanceTimer.current = window.setTimeout(() => {
        setDirection('next')
        setQuestionIndex(index => Math.min(index + 1, assessment.questions.length - 1))
      }, 380)
    }
  }

  const completeAssessment = () => {
    if (!assessment) return
    const complete = assessment.questions.every((_, index) => answers[index] !== undefined)
    if (!complete) return

    const finalAnswers = answers as number[]
    const rawScore = finalAnswers.reduce((total, value) => total + value, 0)
    const score = assessment.id === 'who5' ? rawScore * 4 : rawScore
    const maximum = assessment.id === 'who5'
      ? 100
      : assessment.questions.length * (assessment.id === 'stress' ? 4 : 3)

    const record: AssessmentRecord = {
      id: newId(),
      assessmentId: assessment.id,
      title: assessment.title,
      score,
      maximum,
      interpretation: assessmentInterpretation(assessment.id, rawScore).level,
      date: new Date().toISOString(),
      answers: [...finalAnswers]
    }

    const updated = [record, ...history]
    setHistory(updated)
    saveRecords(STORAGE_KEY, updated)
    setResult(record)
    scrollToTop()
  }

  const deleteRecord = (id: string) => {
    const updated = history.filter(record => record.id !== id)
    setHistory(updated)
    saveRecords(STORAGE_KEY, updated)
    setPendingDelete(null)
  }

  // Keyboard: 1–6 choose an answer, ← → move between questions
  useEffect(() => {
    if (!assessment || result || confirmLeave) return undefined

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const number = Number(event.key)
      if (number >= 1 && number <= assessment.options.length) {
        answerQuestion(assessment.options[number - 1].value)
      } else if (event.key === 'ArrowRight') {
        const isLast = questionIndex === assessment.questions.length - 1
        if (answers[questionIndex] !== undefined && !isLast) goNext()
      } else if (event.key === 'ArrowLeft' && questionIndex > 0) {
        goBack()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assessment, result, confirmLeave, questionIndex, answers, autoAdvance])

  // Escape closes the leave dialog
  useEffect(() => {
    if (!confirmLeave) return undefined
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setConfirmLeave(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [confirmLeave])

  // Move focus to the new question for screen-reader users
  useEffect(() => {
    if (assessment && !result) questionRef.current?.focus({ preventScroll: true })
  }, [questionIndex, selected, result, assessment])

  let content: ReactNode

  /* =================================================================
     RESULTS
  ================================================================= */
  if (result && assessment) {
    const interpretation = assessmentInterpretation(
      result.assessmentId,
      assessment.id === 'who5' ? result.score / 4 : result.score
    )
    const isSafetyConcern = assessment.id === 'phq9' && (result.answers[8] ?? 0) > 0
    const previous = history.find(
      record => record.assessmentId === result.assessmentId && record.id !== result.id
    )
    const difference = previous ? result.score - previous.score : 0

    content = (
      <div className="page-panel ac-view">
        <button className="text-button ac-back" onClick={returnToCentre}>
          <ArrowLeft size={16} /> Back to assessments
        </button>

        <div className="ac-result-head">
          <div className="eyebrow">YOUR RESULTS · {assessment.subtitle.toUpperCase()}</div>
          <h1>{assessment.title}</h1>
          <p className="page-intro">Completed {formatDay(result.date)}</p>
        </div>

        {isSafetyConcern && (
          <div className="ac-safety ac-rise">
            <div className="ac-safety-head">
              <span className="ac-safety-icon"><ShieldCheck size={22} /></span>
              <div>
                <h3>Your safety matters most</h3>
                <p>
                  You said you have had thoughts of being better off dead or of hurting
                  yourself. Thank you for being honest. You deserve support, and it is
                  worth speaking with someone today, whatever your score says.
                </p>
              </div>
            </div>
            <SupportResources />
            <p className="ac-safety-note">
              If you might act on these thoughts or cannot keep yourself safe, go to the
              nearest emergency department or call emergency services now. If you can,
              stay with someone you trust and keep away from anything you could use to
              hurt yourself.
            </p>
          </div>
        )}

        <div className="ac-result-card ac-rise">
          <ScoreRing score={result.score} maximum={result.maximum} />
          <div className="ac-result-text">
            <span className="ac-level">{interpretation.level}</span>
            <p>{interpretation.message}</p>
          </div>
        </div>

        <div className="ac-panel ac-rise">
          <div className="eyebrow">WHERE YOU ARE ON THE SCALE</div>
          <ScoreScale id={assessment.id} score={result.score} maximum={result.maximum} />
          {previous && (
            <p className="ac-compare">
              {difference === 0
                ? `This matches your previous result on ${formatDay(previous.date)}.`
                : `Your previous result on ${formatDay(previous.date)} was ${previous.score}/${previous.maximum}, so this is ${Math.abs(difference)} point${Math.abs(difference) === 1 ? '' : 's'} ${difference < 0 ? 'lower' : 'higher'}.`}
              {' '}Scores naturally shift with what is happening in life.
            </p>
          )}
        </div>

        <div className="soft-callout ac-rise">
          <Heart size={21} />
          <div>
            <strong>A gentle next step</strong>
            <p>{interpretation.recommendation}</p>
          </div>
        </div>

        <div className="ac-panel ac-rise">
          <h3>Understanding your result</h3>
          <p>
            This score reflects your answers to one screening questionnaire. It does not
            establish a diagnosis or explain everything you may be experiencing.
          </p>
          <p>
            Your experiences matter regardless of your score. If you are concerned about
            your mental health, consider seeking a professional assessment.
          </p>
        </div>

        <div className="ac-actions">
          <button className="button button-primary" onClick={() => startAssessment(assessment.id)}>
            <RotateCcw size={16} /> Retake assessment
          </button>
          <button className="button button-outline" onClick={returnToCentre}>
            Assessment centre
          </button>
        </div>

        <p className="disclaimer">
          Screening tools support reflection and identification of possible concerns. They
          are not diagnostic instruments when used alone.
        </p>
      </div>
    )

  /* =================================================================
     QUESTIONS
  ================================================================= */
  } else if (assessment) {
    const total = assessment.questions.length
    const currentQuestion = assessment.questions[questionIndex]
    const selectedAnswer = answers[questionIndex]
    const isLast = questionIndex === total - 1
    const answeredCount = answers.filter(answer => answer !== undefined).length
    const showItemNineSafety =
      assessment.id === 'phq9' && questionIndex === 8 && (selectedAnswer ?? 0) > 0

    content = (
      <div className="page-panel ac-view">
        <button className="text-button ac-back" onClick={requestExit}>
          <ArrowLeft size={16} /> Exit assessment
        </button>

        <div className="ac-intro">
          <div className="eyebrow">{assessment.subtitle.toUpperCase()} · SELF-ASSESSMENT</div>
          <h1>{assessment.title}</h1>
          <p className="page-intro">{assessment.description}</p>
        </div>

        <div className="ac-q">
          <div className="ac-q-top">
            <strong>Question {questionIndex + 1} <span>of {total}</span></strong>
            <span className="ac-chip-static"><Clock size={13} /> {assessment.timeframe}</span>
          </div>

          <div
            className="ac-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={answeredCount}
            aria-label={`${answeredCount} of ${total} questions answered`}
          >
            {assessment.questions.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to question ${index + 1}`}
                className={[
                  'ac-seg',
                  answers[index] !== undefined ? 'done' : '',
                  index === questionIndex ? 'current' : ''
                ].join(' ')}
                disabled={index > answeredCount}
                onClick={() => {
                  clearAdvanceTimer()
                  setDirection(index > questionIndex ? 'next' : 'back')
                  setQuestionIndex(index)
                }}
              />
            ))}
          </div>

          <div key={questionIndex} className={`ac-q-body ac-slide-${direction}`}>
            <h2 ref={questionRef} tabIndex={-1} className="ac-q-title">
              {currentQuestion.question}
            </h2>
            <p className="ac-hint">Choose the answer that best describes your experience.</p>

            <div className="ac-options" role="radiogroup" aria-label={currentQuestion.question}>
              {assessment.options.map((option, index) => {
                const isSelected = selectedAnswer === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`ac-option ${isSelected ? 'selected' : ''}`}
                    onClick={() => answerQuestion(option.value)}
                  >
                    <span className="ac-radio">
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="ac-option-label">{option.label}</span>
                    <kbd className="ac-key" aria-hidden="true">{index + 1}</kbd>
                  </button>
                )
              })}
            </div>
          </div>

          {showItemNineSafety && (
            <div className="ac-safety ac-safety-inline ac-rise" role="alert">
              <div className="ac-safety-head">
                <span className="ac-safety-icon"><ShieldCheck size={20} /></span>
                <div>
                  <h3>Thank you for answering honestly</h3>
                  <p>
                    If these thoughts feel hard to manage, please reach out to someone now.
                    You can finish the assessment afterwards.
                  </p>
                </div>
              </div>
              <SupportResources />
            </div>
          )}

          <div className="ac-q-foot">
            <button className="button button-outline" disabled={questionIndex === 0} onClick={goBack}>
              <ArrowLeft size={16} /> Previous
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={autoAdvance}
              className={`ac-switch ${autoAdvance ? 'on' : ''}`}
              onClick={() => setAutoAdvance(value => !value)}
            >
              <span className="ac-switch-track"><span className="ac-switch-thumb" /></span>
              <span className="ac-switch-label">Move on automatically</span>
            </button>

            {isLast ? (
              <button
                className="button button-primary"
                disabled={selectedAnswer === undefined}
                onClick={completeAssessment}
              >
                View results <ArrowRight size={16} />
              </button>
            ) : (
              <button
                className="button button-primary"
                disabled={selectedAnswer === undefined}
                onClick={goNext}
              >
                Next <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>

        <p className="ac-keys-hint">
          Tip: press <kbd>1</kbd>–<kbd>{assessment.options.length}</kbd> to answer, and <kbd>←</kbd> <kbd>→</kbd> to move.
        </p>

        <p className="disclaimer">
          Your responses are saved only when you complete the assessment. You may exit at
          any time. This screening is not a diagnosis.
        </p>

        {confirmLeave && (
          <div className="ac-dialog-backdrop" onClick={() => setConfirmLeave(false)}>
            <div
              className="ac-dialog"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="ac-leave-title"
              onClick={event => event.stopPropagation()}
            >
              <div className="ac-dialog-icon"><RotateCcw size={22} /></div>
              <h3 id="ac-leave-title">Leave this assessment?</h3>
              <p>
                Your answers are only saved when you finish, so leaving now means starting
                again next time.
              </p>
              <div className="ac-dialog-actions">
                <button className="button button-primary" autoFocus onClick={() => setConfirmLeave(false)}>
                  Keep going
                </button>
                <button className="button button-outline" onClick={returnToCentre}>
                  Leave
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )

  /* =================================================================
     HUB
  ================================================================= */
  } else {
    const visibleHistory = filter === 'all'
      ? history
      : history.filter(record => record.assessmentId === filter)

    content = (
      <div className="page-panel ac-view">
        <div className="eyebrow">AWARENESS · SELF-DISCOVERY</div>
        <h1>Your Assessment Centre</h1>
        <p className="page-intro">
          Take a moment to understand how you have been feeling. These guided assessments
          can help you reflect on your emotional wellbeing, recognise possible concerns and
          explore helpful next steps.
        </p>

        <div className="soft-callout">
          <Heart size={21} />
          <div>
            <strong>A space without judgement</strong>
            <p>
              Answer honestly and at your own pace. There are no right or wrong answers, and
              you can choose whichever assessment feels relevant to you.
            </p>
          </div>
        </div>

        <div className="ac-section-head">
          <div className="eyebrow">EXPLORE YOUR WELLBEING</div>
          <h2>Choose an assessment</h2>
        </div>

        <div className="ac-grid">
          {assessmentDefinitions.map(definition => {
            const meta = assessmentMeta[definition.id]
            const Icon = meta.icon
            const records = history.filter(record => record.assessmentId === definition.id)
            const last = records[0]
            const trend = records.slice(0, 6).reverse().map(record => record.score)

            return (
              <button
                key={definition.id}
                type="button"
                className="ac-card"
                style={{ '--tone': meta.tone, '--tone-fg': meta.toneFg } as CSSProperties}
                onClick={() => startAssessment(definition.id)}
              >
                <span className="ac-card-icon"><Icon size={24} /></span>
                <span className="ac-tag">{meta.tag}</span>
                <strong className="ac-card-title">{definition.title}</strong>
                <span className="ac-card-desc">{meta.blurb}</span>

                <span className="ac-card-meta"><Clock size={14} /> {meta.duration}</span>

                {last && (
                  <span className="ac-last">
                    <span>
                      Last taken {formatDay(last.date)}
                      <b>{last.score}/{last.maximum}</b>
                    </span>
                    <Sparkline values={trend} maximum={last.maximum} />
                  </span>
                )}

                <span className="ac-card-cta">
                  {last ? 'Take it again' : 'Begin assessment'} <ArrowRight size={16} />
                </span>
              </button>
            )
          })}
        </div>

        <div className="ac-section-head">
          <div className="eyebrow">YOUR REFLECTIONS</div>
          <h2>Previous assessment results</h2>
        </div>

        {history.length === 0 ? (
          <div className="ac-empty">
            <span className="ac-empty-icon"><Activity size={24} /></span>
            <h3>Your results will appear here</h3>
            <p>Complete your first assessment to begin building your personal reflection history.</p>
          </div>
        ) : (
          <>
            <div className="ac-filters" role="group" aria-label="Filter results">
              {(['all', ...assessmentDefinitions.map(item => item.id)] as const).map(id => (
                <button
                  key={id}
                  type="button"
                  className={`ac-filter ${filter === id ? 'active' : ''}`}
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {id === 'all' ? 'All' : assessmentMeta[id].tag}
                </button>
              ))}
            </div>

            <div className="ac-records">
              {visibleHistory.length === 0 && (
                <p className="ac-no-match">No results for this assessment yet.</p>
              )}

              {visibleHistory.map(record => (
                <div className="ac-record" key={record.id}>
                  <div className="ac-record-main">
                    <strong>{record.title}</strong>
                    <span>{record.interpretation}</span>
                    <small>{formatDay(record.date)}</small>
                  </div>

                  <div className="ac-record-side">
                    <div className="ac-record-score">
                      <b>{record.score}<i>/{record.maximum}</i></b>
                      <span className="ac-mini-bar">
                        <span style={{ width: `${(record.score / record.maximum) * 100}%` }} />
                      </span>
                    </div>

                    {pendingDelete === record.id ? (
                      <span className="ac-confirm-delete">
                        <button type="button" className="danger" onClick={() => deleteRecord(record.id)}>
                          Delete
                        </button>
                        <button type="button" onClick={() => setPendingDelete(null)}>Cancel</button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="ac-icon-btn"
                        aria-label={`Delete ${record.title} result from ${formatDay(record.date)}`}
                        onClick={() => setPendingDelete(record.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="ac-panel">
          <h3>Important to remember</h3>
          <p>
            These tools are intended to support self-awareness and identify possible areas of
            concern. They do not provide a medical or psychiatric diagnosis. A qualified
            professional can help interpret results in the context of your personal
            circumstances.
          </p>
          <p>
            If you are experiencing thoughts of self-harm or suicide, you deserve timely
            support regardless of your assessment score. Seek urgent help if you may be in
            immediate danger.
          </p>
        </div>

        <p className="disclaimer">
          MindSpace is an educational wellbeing companion, not a substitute for professional
          mental healthcare.
        </p>
      </div>
    )
  }

  return (
    <div className="ac">
      <style>{assessmentStyles}</style>
      {content}
    </div>
  )
}

/* =====================================================================
   STYLES
===================================================================== */

const assessmentStyles = `
.ac {
  --ac-ease: var(--ms-ease, cubic-bezier(.22, 1, .36, 1));
  --ac-ink: #43325A;
  --ac-soft: #8B7F98;
  --ac-line: #EDE6F6;
  --ac-p900: #3E2766;
  --ac-p600: #6846A0;
  --ac-p500: #8060B7;
  --ac-p300: #C9B6F4;
  --ac-p100: #F0E8FC;
  --ac-p50: #FAF7FF;
  --ac-shadow-sm: 0 1px 2px rgba(80,50,130,.04), 0 4px 14px rgba(80,50,130,.05);
  --ac-shadow-md: 0 18px 40px -14px rgba(80,50,130,.28);
}

.ac button { font: inherit; }

/* ---------- Motion ---------- */
@keyframes ac-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ac-in-next { from { opacity: 0; transform: translateX(36px); } to { opacity: 1; transform: none; } }
@keyframes ac-in-back { from { opacity: 0; transform: translateX(-36px); } to { opacity: 1; transform: none; } }
@keyframes ac-pop { 0% { transform: scale(.6); } 60% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes ac-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ac-dialog { from { opacity: 0; transform: translateY(20px) scale(.96); } to { opacity: 1; transform: none; } }

.ac-view { animation: ac-rise .6s var(--ac-ease) both; }
.ac-rise { animation: ac-rise .65s var(--ac-ease) both; }
.ac-slide-next { animation: ac-in-next .45s var(--ac-ease) both; }
.ac-slide-back { animation: ac-in-back .45s var(--ac-ease) both; }

.ac-back { display: inline-flex; align-items: center; gap: 7px; margin-bottom: 8px; }

/* ---------- Hub ---------- */
.ac .soft-callout { margin: 24px 0 8px; }

.ac-section-head { margin: 44px 0 18px; }
.ac-section-head h2 {
  font: 800 24px var(--ms-font-display, 'Manrope', sans-serif);
  letter-spacing: -.7px;
  color: #3F2E52;
  margin: 7px 0 0;
}

.ac-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }

.ac-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  text-align: left;
  padding: 26px;
  min-height: 270px;
  background: #fff;
  color: inherit;
  border: 1px solid var(--ac-line);
  border-radius: 24px;
  box-shadow: var(--ac-shadow-sm);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform .5s var(--ac-ease), box-shadow .5s var(--ac-ease), border-color .3s ease;
  animation: ac-rise .65s var(--ac-ease) both;
}
.ac-card:nth-child(2) { animation-delay: .08s; }
.ac-card:nth-child(3) { animation-delay: .16s; }
.ac-card:nth-child(4) { animation-delay: .24s; }

.ac-card::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -70px;
  right: -70px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--tone), transparent 70%);
  opacity: .55;
  transition: opacity .5s ease, transform .7s var(--ac-ease);
}
.ac-card::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0 0 auto 0;
  height: 3px;
  background: linear-gradient(90deg, var(--tone-fg), transparent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .6s var(--ac-ease);
}
.ac-card:hover { transform: translateY(-8px); border-color: var(--ac-p300); box-shadow: var(--ac-shadow-md); }
.ac-card:hover::before { opacity: 1; transform: scale(1.25); }
.ac-card:hover::after { transform: scaleX(1); }
.ac-card:active { transform: translateY(-3px) scale(.985); }
.ac-card:focus-visible { outline: 3px solid #B69AE8; outline-offset: 3px; }

.ac-card-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 10px;
  border-radius: 16px;
  background: var(--tone);
  color: var(--tone-fg);
  box-shadow: inset 0 0 0 1px rgba(128, 96, 183, .14);
  transition: transform .5s var(--ac-ease);
}
.ac-card:hover .ac-card-icon { transform: scale(1.12) rotate(-7deg); }

.ac-tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--tone-fg);
}
.ac-card-title { font: 800 19px/1.25 var(--ms-font-display, 'Manrope', sans-serif); letter-spacing: -.3px; color: var(--ac-ink); }
.ac-card-desc { font-size: 14px; line-height: 1.65; color: var(--ac-soft); }

.ac-card-meta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: #9A8DA8;
}

.ac-last {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--ac-p50);
  border: 1px solid #F0E9FA;
  font-size: 12px;
  color: #7B6A89;
}
.ac-last b { margin-left: 8px; color: var(--ac-p600); font-size: 13px; }

.ac-spark { width: 84px; height: 28px; flex-shrink: 0; }
.ac-spark polyline { fill: none; stroke: #9C74DC; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ac-spark circle { fill: var(--ac-p600); }

.ac-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ac-p500);
  transition: gap .35s var(--ac-ease), color .25s ease;
}
.ac-card:hover .ac-card-cta { gap: 14px; color: var(--ac-p600); }

/* ---------- History ---------- */
.ac-empty {
  display: grid;
  justify-items: center;
  text-align: center;
  padding: 40px 28px;
  border-radius: 24px;
  background: linear-gradient(130deg, #F6F1FD, #EBE0F8);
  border: 1px solid rgba(201, 182, 244, .5);
}
.ac-empty-icon {
  display: grid; place-items: center;
  width: 56px; height: 56px; margin-bottom: 14px;
  border-radius: 18px;
  background: linear-gradient(145deg, #E6D7F8, #D3BDF0);
  color: #7653A2;
  box-shadow: 0 14px 28px -10px rgba(112, 70, 189, .45);
}
.ac-empty h3 { margin: 0 0 6px; font: 800 19px var(--ms-font-display, 'Manrope', sans-serif); color: #55397A; }
.ac-empty p { margin: 0; max-width: 380px; font-size: 14px; line-height: 1.7; color: #84788F; }

.ac-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.ac-filter {
  border: 1px solid #E7DEF1;
  background: #fff;
  color: #6F6080;
  border-radius: 999px;
  padding: 8px 15px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: transform .3s var(--ac-ease), background .25s ease, color .25s ease, border-color .25s ease, box-shadow .3s ease;
}
.ac-filter:hover { transform: translateY(-2px); border-color: var(--ac-p300); color: var(--ac-p600); }
.ac-filter.active {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(135deg, #7046BD, #8060B7 60%, #9B78D8);
  box-shadow: 0 10px 22px -8px rgba(112, 70, 189, .55);
}

.ac-records { display: grid; gap: 10px; }
.ac-no-match { margin: 6px 0; font-size: 14px; color: var(--ac-soft); }

.ac-record {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  background: #fff;
  border: 1px solid var(--ac-line);
  border-radius: 18px;
  box-shadow: var(--ac-shadow-sm);
  animation: ac-rise .5s var(--ac-ease) both;
  transition: transform .4s var(--ac-ease), border-color .3s ease, box-shadow .4s ease;
}
.ac-record:hover { transform: translateX(5px); border-color: var(--ac-p300); box-shadow: var(--ac-shadow-md); }

.ac-record-main { display: grid; gap: 3px; min-width: 0; }
.ac-record-main strong { font: 800 15px var(--ms-font-display, 'Manrope', sans-serif); color: var(--ac-ink); }
.ac-record-main span { font-size: 13.5px; color: #7B6A89; }
.ac-record-main small { font-size: 12px; color: #A094B0; }

.ac-record-side { display: flex; align-items: center; gap: 14px; flex-shrink: 0; }
.ac-record-score { display: grid; justify-items: end; gap: 6px; }
.ac-record-score b { font: 800 20px var(--ms-font-display, 'Manrope', sans-serif); color: var(--ac-p600); }
.ac-record-score i { font-style: normal; font-size: 13px; color: #A094B0; font-weight: 600; }
.ac-mini-bar { width: 74px; height: 6px; border-radius: 6px; background: #EEE7F7; overflow: hidden; }
.ac-mini-bar span { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, #B99BF0, #6846A0); }

.ac-icon-btn {
  display: grid; place-items: center;
  width: 36px; height: 36px;
  border: 0; border-radius: 11px;
  background: transparent;
  color: #A094B0;
  cursor: pointer;
  transition: background .25s ease, color .25s ease;
}
.ac-icon-btn:hover { background: #F7ECF3; color: #B0568F; }

.ac-confirm-delete { display: inline-flex; gap: 6px; }
.ac-confirm-delete button {
  border: 1px solid #E7DEF1; background: #fff; color: #6F6080;
  border-radius: 10px; padding: 7px 11px; font-size: 12.5px; font-weight: 700; cursor: pointer;
}
.ac-confirm-delete button.danger { background: #B0568F; border-color: #B0568F; color: #fff; }

.ac-panel {
  margin-top: 22px;
  padding: 26px;
  background: #fff;
  border: 1px solid var(--ac-line);
  border-radius: 22px;
  box-shadow: var(--ac-shadow-sm);
}
.ac-panel h3 { margin: 0 0 8px; font: 800 17px var(--ms-font-display, 'Manrope', sans-serif); color: var(--ac-ink); }
.ac-panel p { margin: 0 0 10px; font-size: 14px; line-height: 1.75; color: var(--ac-soft); }
.ac-panel p:last-child { margin-bottom: 0; }

/* ---------- Question flow ---------- */
.ac-intro { margin-top: 18px; }

.ac-q {
  margin-top: 22px;
  padding: 30px;
  background: #fff;
  border: 1px solid var(--ac-line);
  border-radius: 28px;
  box-shadow: var(--ac-shadow-md);
}

.ac-q-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ac-q-top strong { font: 800 15px var(--ms-font-display, 'Manrope', sans-serif); color: var(--ac-p600); }
.ac-q-top strong span { font-weight: 600; color: #A094B0; }

.ac-chip-static {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--ac-p100);
  color: #7956AD;
  font-size: 12px; font-weight: 700;
}

.ac-progress { display: flex; gap: 6px; margin: 18px 0 30px; }
.ac-seg {
  flex: 1;
  height: 9px;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: #EEE7F7;
  cursor: pointer;
  transition: background .35s ease, transform .3s var(--ac-ease), box-shadow .3s ease;
}
.ac-seg:disabled { cursor: default; }
.ac-seg.done { background: linear-gradient(90deg, #B99BF0, #8060B7); }
.ac-seg.current { background: linear-gradient(90deg, #8060B7, #6846A0); box-shadow: 0 0 0 3px rgba(167, 138, 207, .28); transform: scaleY(1.25); }
.ac-seg:not(:disabled):hover { transform: scaleY(1.5); }

.ac-q-title {
  margin: 0;
  font: 800 clamp(21px, 2.6vw, 27px)/1.4 var(--ms-font-display, 'Manrope', sans-serif);
  letter-spacing: -.5px;
  color: #3F2E52;
  outline: none;
}
.ac-hint { margin: 10px 0 0; font-size: 14px; color: #9A8DA8; }

.ac-options { display: grid; gap: 11px; margin-top: 26px; }

.ac-option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 15px;
  width: 100%;
  min-height: 58px;
  padding: 14px 18px;
  text-align: left;
  color: #5E4F70;
  background: #fff;
  border: 1.5px solid #E7DEF1;
  border-radius: 18px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform .35s var(--ac-ease), border-color .25s ease, background .25s ease, box-shadow .35s ease, color .25s ease;
}
.ac-option:hover {
  transform: translateX(6px);
  border-color: var(--ac-p300);
  background: var(--ac-p50);
  box-shadow: 0 12px 26px -14px rgba(112, 70, 189, .4);
}
.ac-option:active { transform: scale(.985); }
.ac-option:focus-visible { outline: 3px solid #B69AE8; outline-offset: 3px; }

.ac-option.selected {
  color: #4E2F7F;
  font-weight: 700;
  border-color: #A78ACF;
  background: linear-gradient(135deg, #F7F1FE, #EADFF9);
  box-shadow: 0 0 0 3px rgba(167, 138, 207, .2), 0 14px 28px -14px rgba(112, 70, 189, .5);
}

.ac-radio {
  display: grid; place-items: center;
  flex-shrink: 0;
  width: 24px; height: 24px;
  border-radius: 50%;
  border: 2px solid #D5C7EA;
  background: #fff;
  color: #fff;
  transition: background .25s ease, border-color .25s ease;
}
.ac-option:hover .ac-radio { border-color: #A78ACF; }
.ac-option.selected .ac-radio {
  background: linear-gradient(135deg, #8F6CC8, #6846A0);
  border-color: transparent;
  animation: ac-pop .4s var(--ac-ease);
}

.ac-option-label { flex: 1; font-size: 15.5px; line-height: 1.4; }

.ac-key {
  display: none;
  min-width: 26px;
  padding: 3px 7px;
  text-align: center;
  font: 700 12px var(--ms-font-body, 'DM Sans', sans-serif);
  color: #A094B0;
  background: #F6F1FC;
  border: 1px solid #E9DFF6;
  border-bottom-width: 2px;
  border-radius: 7px;
}
@media (hover: hover) and (pointer: fine) { .ac-key { display: inline-block; } }

.ac-q-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 30px;
  padding-top: 22px;
  border-top: 1px solid #F1EBF8;
}

.ac-switch {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 6px 8px;
  border: 0; background: transparent;
  color: #8B7F98;
  font-size: 13px; font-weight: 600;
  cursor: pointer;
}
.ac-switch-track {
  position: relative;
  width: 38px; height: 22px;
  border-radius: 22px;
  background: #DDD2EC;
  transition: background .3s ease;
}
.ac-switch-thumb {
  position: absolute; top: 3px; left: 3px;
  width: 16px; height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 6px rgba(60, 30, 100, .25);
  transition: transform .35s var(--ac-ease);
}
.ac-switch.on .ac-switch-track { background: linear-gradient(135deg, #8F6CC8, #6846A0); }
.ac-switch.on .ac-switch-thumb { transform: translateX(16px); }
.ac-switch:focus-visible { outline: 3px solid #B69AE8; outline-offset: 3px; border-radius: 10px; }

.ac-keys-hint { display: none; margin: 14px 4px 0; font-size: 12.5px; color: #A094B0; }
.ac-keys-hint kbd {
  padding: 1px 6px; font: 700 11.5px inherit; color: #8B7F98;
  background: #F6F1FC; border: 1px solid #E9DFF6; border-radius: 6px;
}
@media (hover: hover) and (pointer: fine) { .ac-keys-hint { display: block; } }

/* ---------- Safety ---------- */
.ac-safety {
  margin-top: 22px;
  padding: 24px;
  border-radius: 22px;
  background: linear-gradient(135deg, #FBF0F7, #F3E8FA);
  border: 1.5px solid #E3C6DF;
  box-shadow: 0 18px 40px -22px rgba(176, 86, 143, .45);
}
.ac-safety-inline { margin: 24px 0 0; padding: 20px; }
.ac-safety-head { display: flex; gap: 14px; }
.ac-safety-icon {
  display: grid; place-items: center;
  flex-shrink: 0;
  width: 44px; height: 44px;
  border-radius: 14px;
  background: linear-gradient(145deg, #C46FA5, #8F5AB5);
  color: #fff;
  box-shadow: 0 10px 22px -8px rgba(143, 90, 181, .6);
}
.ac-safety h3 { margin: 2px 0 6px; font: 800 17px var(--ms-font-display, 'Manrope', sans-serif); color: #66336F; }
.ac-safety p { margin: 0; font-size: 14px; line-height: 1.7; color: #7C5A85; }
.ac-safety-note { margin-top: 16px !important; font-size: 13.5px !important; }

.ac-resources { display: grid; gap: 9px; margin-top: 18px; }
.ac-resource {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 14px;
  background: rgba(255, 255, 255, .85);
  border: 1px solid #EBD6E7;
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  transition: transform .35s var(--ac-ease), box-shadow .35s ease, border-color .25s ease;
}
.ac-resource:hover { transform: translateY(-2px); border-color: #C46FA5; box-shadow: 0 12px 24px -14px rgba(176, 86, 143, .6); }
.ac-resource-icon {
  display: grid; place-items: center;
  width: 34px; height: 34px;
  border-radius: 11px;
  background: #F6E3F0; color: #A24E84;
}
.ac-resource-text { flex: 1; display: grid; gap: 2px; min-width: 0; }
.ac-resource-text strong { font-size: 14px; color: #66336F; }
.ac-resource-text small { font-size: 12px; line-height: 1.4; color: #8E6E96; }
.ac-resource-number { font: 800 15px var(--ms-font-display, 'Manrope', sans-serif); color: #7A3D86; white-space: nowrap; }

/* ---------- Results ---------- */
.ac-result-head { margin-top: 18px; }

.ac-result-card {
  display: flex;
  align-items: center;
  gap: 34px;
  margin-top: 22px;
  padding: 34px;
  border-radius: 28px;
  color: #fff;
  background:
    radial-gradient(500px 260px at 100% 0%, rgba(255,255,255,.16), transparent 60%),
    linear-gradient(120deg, #63419A 0%, #7C5BB4 55%, #A485D4 100%);
  box-shadow: 0 30px 60px -24px rgba(103, 69, 154, .55);
}

.ac-ring { position: relative; width: 168px; height: 168px; flex-shrink: 0; }
.ac-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.ac-ring-track { fill: none; stroke: rgba(255,255,255,.18); stroke-width: 10; }
.ac-ring-bar {
  fill: none;
  stroke: #fff;
  stroke-width: 10;
  stroke-linecap: round;
  transition: stroke-dashoffset 1.3s var(--ac-ease);
  filter: drop-shadow(0 0 8px rgba(255,255,255,.45));
}
.ac-ring-center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
.ac-ring-center strong { font: 800 46px/1 var(--ms-font-display, 'Manrope', sans-serif); letter-spacing: -2px; }
.ac-ring-center span { margin-top: 4px; font-size: 13px; opacity: .8; }

.ac-result-text { min-width: 0; }
.ac-level {
  display: inline-block;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(255,255,255,.18);
  border: 1px solid rgba(255,255,255,.3);
  font-size: 13px; font-weight: 700; letter-spacing: .02em;
}
.ac-result-text p { margin: 14px 0 0; font-size: 16px; line-height: 1.75; color: #F3ECFC; }

.ac-scale { margin-top: 18px; }
.ac-scale-bar { position: relative; display: flex; gap: 3px; height: 14px; margin-top: 30px; }
.ac-scale-seg { border-radius: 8px; }
.ac-scale-seg:first-child { border-radius: 14px 8px 8px 14px; }
.ac-scale-seg:last-of-type { border-radius: 8px 14px 14px 8px; }

.ac-marker {
  position: absolute;
  top: -8px;
  width: 0; height: 0;
  transform: translateX(-50%);
}
.ac-marker::before {
  content: "";
  position: absolute; left: -7px; top: 8px;
  width: 14px; height: 30px;
  border-radius: 8px;
  background: #3E2766;
  border: 3px solid #fff;
  box-shadow: 0 6px 14px rgba(62, 39, 102, .4);
}
.ac-marker span {
  position: absolute; left: 50%; top: -22px;
  transform: translateX(-50%);
  padding: 3px 9px;
  border-radius: 8px;
  background: #3E2766;
  color: #fff;
  font-size: 11px; font-weight: 700;
}

.ac-scale-ticks { display: flex; gap: 3px; margin-top: 16px; }
.ac-scale-ticks span { text-align: center; font-size: 11.5px; font-weight: 600; color: #A094B0; }

.ac-compare { margin: 20px 0 0 !important; padding: 12px 14px; border-radius: 12px; background: var(--ac-p50); }

.ac-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }

/* ---------- Leave dialog ---------- */
.ac-dialog-backdrop {
  position: fixed; inset: 0; z-index: 60;
  display: grid; place-items: center;
  padding: 20px;
  background: rgba(42, 25, 61, .5);
  backdrop-filter: blur(8px);
  animation: ac-fade .3s ease both;
}
.ac-dialog {
  width: min(100%, 420px);
  padding: 30px;
  text-align: center;
  background: #fff;
  border-radius: 26px;
  box-shadow: 0 40px 100px -20px rgba(65, 35, 94, .5);
  animation: ac-dialog .45s var(--ac-ease) both;
}
.ac-dialog-icon {
  display: grid; place-items: center;
  width: 54px; height: 54px; margin: 0 auto 14px;
  border-radius: 18px;
  background: linear-gradient(145deg, #F1E8FC, #E1D0F6);
  color: #7652A4;
}
.ac-dialog h3 { margin: 0 0 8px; font: 800 20px var(--ms-font-display, 'Manrope', sans-serif); color: #4B3265; }
.ac-dialog p { margin: 0 0 22px; font-size: 14px; line-height: 1.7; color: var(--ac-soft); }
.ac-dialog-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .ac-result-card { flex-direction: column; text-align: center; padding: 30px 22px; gap: 22px; }
}

@media (max-width: 700px) {
  .ac-grid { grid-template-columns: 1fr; }
  .ac-card { min-height: 0; padding: 22px; }
  .ac-q { padding: 22px 18px; border-radius: 24px; }
  .ac-q-title { font-size: 21px; }
  .ac-option { padding: 14px; }
  .ac-option:hover { transform: none; }
  .ac-q-foot { flex-direction: column-reverse; align-items: stretch; }
  .ac-q-foot .button { width: 100%; }
  .ac-switch { align-self: center; }
  .ac-record { flex-direction: column; align-items: flex-start; }
  .ac-record-side { width: 100%; justify-content: space-between; }
  .ac-record:hover { transform: none; }
  .ac-safety { padding: 20px 16px; }
  .ac-resource { flex-wrap: wrap; }
  .ac-resource-number { width: 100%; padding-left: 46px; }
  .ac-section-head h2 { font-size: 21px; }
}

@media (prefers-reduced-motion: reduce) {
  .ac *, .ac *::before, .ac *::after {
    animation: none !important;
    transition-duration: .01ms !important;
  }
}
`

type SelfCareActivity = {
  id: string
  title: string
  category: string
  completed: boolean
}

const selfCareActivities = [
  { id: 'breathing', title: 'Practise guided breathing', category: 'Mindfulness' },
  { id: 'grounding', title: 'Complete the 5-4-3-2-1 exercise', category: 'Grounding' },
  { id: 'walk', title: 'Take a short mindful walk', category: 'Movement' },
  { id: 'water', title: 'Drink a glass of water', category: 'Physical wellbeing' },
  { id: 'journal', title: 'Write down my thoughts', category: 'Reflection' },
  { id: 'rest', title: 'Take a screen-free rest break', category: 'Rest' },
  { id: 'gratitude', title: 'Write down three things I appreciate', category: 'Mindfulness' },
  { id: 'sleep', title: 'Prepare for a restful night', category: 'Sleep' },
]

function SelfCareCentre() {
  const [activeExercise, setActiveExercise] = useState('breathing')
  const [breathing, setBreathing] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [groundingStep, setGroundingStep] = useState(0)

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mindspace-selfcare')
      if (!saved) return []
      const parsed = JSON.parse(saved)
      return parsed.date === new Date().toDateString()
        ? parsed.completed
        : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    if (!breathing) return

    const timer = window.setInterval(() => {
      setElapsed(previous => {
        if (previous >= 59) {
          setBreathing(false)
          return 60
        }
        return previous + 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [breathing])

  useEffect(() => {
    try {
      localStorage.setItem(
        'mindspace-selfcare',
        JSON.stringify({
          date: new Date().toDateString(),
          completed
        })
      )
    } catch {
      // The activity tracker remains usable if storage is unavailable.
    }
  }, [completed])

  const resetBreathing = () => {
    setBreathing(false)
    setElapsed(0)
  }

  const toggleActivity = (id: string) => {
    setCompleted(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    )
  }

  const cyclePosition = elapsed % 14
  const breathingPhase =
    cyclePosition < 4
      ? 'Breathe in'
      : cyclePosition < 8
        ? 'Hold'
        : 'Breathe out'

  const breathingInstruction =
    cyclePosition < 4
      ? 'Slowly draw air in through your nose.'
      : cyclePosition < 8
        ? 'Gently pause. Keep your body relaxed.'
        : 'Slowly release the breath without forcing it.'

  const grounding = [
    {
      number: '5',
      title: 'Things you can see',
      description: 'Look around and identify five things you can see.',
      examples: 'Notice colours, shapes, objects and details.'
    },
    {
      number: '4',
      title: 'Things you can feel',
      description: 'Notice four things you can physically feel.',
      examples: 'Your feet on the floor, clothing, the chair or a gentle breeze.'
    },
    {
      number: '3',
      title: 'Things you can hear',
      description: 'Listen carefully for three sounds.',
      examples: 'A clock, birds, distant voices or the sound of breathing.'
    },
    {
      number: '2',
      title: 'Things you can smell',
      description: 'Identify two smells around you.',
      examples: 'Fresh air, soap, food or another familiar scent.'
    },
    {
      number: '1',
      title: 'Thing you can taste',
      description: 'Notice one taste in your mouth.',
      examples: 'You can take a sip of water and notice its taste.'
    },
  ]

  const mindfulness = [
    {
      title: 'Mindful breathing',
      duration: '2 minutes',
      description: 'Pay attention to each breath as it enters and leaves your body.',
      action: 'Return to breathing',
      exercise: 'breathing'
    },
    {
      title: 'Gratitude pause',
      duration: '3 minutes',
      description: 'Think of three things, however small, that you appreciate today.',
      action: 'Try this activity',
      exercise: 'gratitude'
    },
    {
      title: 'Body awareness',
      duration: '5 minutes',
      description: 'Gently notice sensations in your shoulders, hands, back and feet.',
      action: 'Try this activity',
      exercise: 'body'
    },
    {
      title: 'Mindful observation',
      duration: '3 minutes',
      description: 'Choose an ordinary object and observe its details without rushing.',
      action: 'Try this activity',
      exercise: 'observation'
    },
  ]

  const sleepRoutines = [
    'Reduce screen use before bedtime.',
    'Keep your sleeping environment comfortable and quiet.',
    'Try to maintain a consistent sleep and waking schedule.',
    'Avoid caffeine close to bedtime if it affects your sleep.',
    'Allow yourself time to wind down before going to bed.',
  ]

  const progress = Math.round(
    (completed.length / selfCareActivities.length) * 100
  )

  return (
    <div className="page-panel">
      <div className="eyebrow">MANAGEMENT · YOUR PERSONAL SPACE</div>
      <h1>Your Self-Care Centre</h1>
      <p className="page-intro">
        Caring for yourself does not have to involve big changes.
        Explore small activities that support relaxation, awareness
        and everyday wellbeing. Choose what feels comfortable.
      </p>

      <div className="feature-grid" style={{ marginTop: 25 }}>
        <div className="feature-card">
          <div className="feature-icon"><Activity size={20} /></div>
          <h3>Breathing exercises</h3>
          <p>Slow down and focus on your breathing with a guided timer.</p>
          <button
            className="text-button"
            onClick={() => setActiveExercise('breathing')}
          >
            Start breathing <ArrowRight size={15} />
          </button>
        </div>

        <div className="feature-card">
          <div className="feature-icon"><Compass size={20} /></div>
          <h3>Grounding techniques</h3>
          <p>Reconnect with your surroundings through the five senses.</p>
          <button
            className="text-button"
            onClick={() => setActiveExercise('grounding')}
          >
            Start grounding <ArrowRight size={15} />
          </button>
        </div>

        <div className="feature-card">
          <div className="feature-icon"><Brain size={20} /></div>
          <h3>Mindfulness</h3>
          <p>Practise paying attention to the present moment.</p>
          <button
            className="text-button"
            onClick={() => setActiveExercise('mindfulness')}
          >
            Explore mindfulness <ArrowRight size={15} />
          </button>
        </div>

        <div className="feature-card">
          <div className="feature-icon"><Moon size={20} /></div>
          <h3>Sleep and relaxation</h3>
          <p>Explore simple routines that may support restful sleep.</p>
          <button
            className="text-button"
            onClick={() => setActiveExercise('sleep')}
          >
            Explore sleep routines <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div className="section-heading" style={{ marginTop: 36 }}>
        <div>
          <div className="eyebrow">YOUR PRACTICE</div>
          <h2>Choose an exercise</h2>
        </div>
      </div>

      <div className="stressor-grid">
        {[
          { id: 'breathing', label: 'Guided breathing', icon: Activity },
          { id: 'grounding', label: '5-4-3-2-1 grounding', icon: Compass },
          { id: 'mindfulness', label: 'Mindfulness', icon: Brain },
          { id: 'sleep', label: 'Sleep routines', icon: Moon },
        ].map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={`stressor-option ${activeExercise === item.id ? 'selected' : ''}`}
              onClick={() => {
                setActiveExercise(item.id)
                resetBreathing()
              }}
            >
              <Icon size={17} />
              {item.label}
            </button>
          )
        })}
      </div>

      {activeExercise === 'breathing' && (
        <div className="feature-card" style={{ marginTop: 22, textAlign: 'center' }}>
          <div className="eyebrow">GUIDED EXERCISE · 1 MINUTE</div>
          <h2>Take a moment to breathe</h2>
          <p>
            Follow the circle at a comfortable pace. Do not force your
            breathing. If you feel uncomfortable or dizzy, stop and
            breathe normally.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '30px 0'
          }}>
            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #eee4fa 0%, #d9c4ef 65%, #b99ad9 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 12px #f7f1fb',
                transform: breathing
                  ? cyclePosition < 4
                    ? 'scale(1.15)'
                    : cyclePosition < 8
                      ? 'scale(1.15)'
                      : 'scale(0.85)'
                  : 'scale(1)',
                transition: 'transform 4s ease-in-out',
              }}
            >
              <span style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#56377d'
              }}>
                {breathing && elapsed < 60 ? breathingPhase : 'Breathe'}
              </span>
              <span style={{ color: '#684b87', fontSize: 14 }}>
                {breathing ? `${60 - elapsed}s remaining` : 'At your own pace'}
              </span>
            </div>
          </div>

          <h3>{breathing ? breathingPhase : 'Ready when you are'}</h3>
          <p>{breathing ? breathingInstruction : 'Inhale gently, pause, and exhale slowly.'}</p>

          <div style={{
            height: 9,
            background: '#eee7f5',
            borderRadius: 20,
            overflow: 'hidden',
            margin: '20px 0'
          }}>
            <div style={{
              height: '100%',
              width: `${(elapsed / 60) * 100}%`,
              background: 'linear-gradient(90deg, #b69bd6, #7953a8)',
              transition: 'width 0.5s ease'
            }} />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            flexWrap: 'wrap'
          }}>
            {!breathing && elapsed < 60 && (
              <button
                className="button button-primary"
                onClick={() => setBreathing(true)}
              >
                <Activity size={16} /> {elapsed > 0 ? 'Resume exercise' : 'Begin exercise'}
              </button>
            )}

            {breathing && (
              <button
                className="button button-outline"
                onClick={() => setBreathing(false)}
              >
                Pause
              </button>
            )}

            {elapsed === 60 && (
              <div className="success-note">
                <Check size={16} /> One minute completed. Well done for taking a moment.
              </div>
            )}

            <button className="button button-outline" onClick={resetBreathing}>
              Reset
            </button>
          </div>
        </div>
      )}

      {activeExercise === 'grounding' && (
        <div className="feature-card" style={{ marginTop: 22 }}>
          <div className="eyebrow">GROUNDING · 5 SENSES</div>
          <h2>Reconnect with the present</h2>
          <p>
            The 5-4-3-2-1 exercise invites you to notice your surroundings
            using your senses. Move through each step at your own pace.
          </p>

          <div style={{
            display: 'flex',
            gap: 8,
            margin: '22px 0',
            flexWrap: 'wrap'
          }}>
            {grounding.map((step, index) => (
              <button
                key={step.number}
                onClick={() => setGroundingStep(index)}
                className={`stressor-option ${groundingStep === index ? 'selected' : ''}`}
                style={{ minWidth: 48, justifyContent: 'center' }}
              >
                {step.number}
              </button>
            ))}
          </div>

          <div style={{
            background: '#f8f4fb',
            borderRadius: 16,
            padding: 24,
            marginTop: 16
          }}>
            <div style={{
              fontSize: 42,
              color: '#7953a8',
              fontWeight: 700
            }}>
              {grounding[groundingStep].number}
            </div>
            <h3>{grounding[groundingStep].title}</h3>
            <p>{grounding[groundingStep].description}</p>
            <p style={{ fontSize: 14, opacity: 0.8 }}>
              {grounding[groundingStep].examples}
            </p>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 10,
            marginTop: 20
          }}>
            <button
              className="button button-outline"
              disabled={groundingStep === 0}
              onClick={() => setGroundingStep(current => current - 1)}
            >
              Previous
            </button>
            {groundingStep < 4 ? (
              <button
                className="button button-primary"
                onClick={() => setGroundingStep(current => current + 1)}
              >
                Next step <ArrowRight size={15} />
              </button>
            ) : (
              <button
                className="button button-primary"
                onClick={() => {
                  setGroundingStep(0)
                  toggleActivity('grounding')
                }}
              >
                <Check size={15} /> Finish exercise
              </button>
            )}
          </div>
          <p className="disclaimer">
            If any sense is uncomfortable or unavailable, simply skip that step.
            You can also stop whenever you wish.
          </p>
        </div>
      )}

      {activeExercise === 'mindfulness' && (
        <div style={{ marginTop: 22 }}>
          <div className="eyebrow">MINDFULNESS PRACTICE</div>
          <h2>Small moments of awareness</h2>
          <p className="page-intro">
            These short activities can help you practise attention and
            awareness without needing special equipment.
          </p>

          <div className="feature-grid">
            {mindfulness.map(item => (
              <div className="feature-card" key={item.title}>
                <div className="feature-icon"><Sparkles size={20} /></div>
                <span className="theory-tag">{item.duration}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button
                  className="text-button"
                  onClick={() => {
                    if (item.exercise === 'breathing') {
                      setActiveExercise('breathing')
                      resetBreathing()
                    } else {
                      toggleActivity(item.exercise)
                    }
                  }}
                >
                  {item.action} <ArrowRight size={15} />
                </button>
                {completed.includes(item.exercise) && (
                  <small className="success-note">Completed today</small>
                )}
              </div>
            ))}
          </div>

          <div className="soft-callout" style={{ marginTop: 22 }}>
            <Heart size={20} />
            <div>
              <strong>There is no perfect way to practise mindfulness.</strong>
              <p>
                If your attention wanders, gently bring it back.
                That is part of the practice.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeExercise === 'sleep' && (
        <div style={{ marginTop: 22 }}>
          <div className="eyebrow">REST & RECOVERY</div>
          <h2>Build a gentle wind-down routine</h2>
          <p className="page-intro">
            A consistent, relaxing routine may help prepare your mind
            and body for sleep. Choose a few steps that suit your life.
          </p>

          <div className="feature-card">
            {sleepRoutines.map((routine, index) => (
              <div key={routine} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: '15px 0',
                borderBottom: index < sleepRoutines.length - 1
                  ? '1px solid #eee'
                  : 'none'
              }}>
                <div className="feature-icon"><Moon size={18} /></div>
                <p style={{ margin: 0 }}>{routine}</p>
              </div>
            ))}
          </div>

          <div className="soft-callout" style={{ marginTop: 22 }}>
            <CircleHelp size={20} />
            <div>
              <strong>When sleep difficulties continue</strong>
              <p>
                Persistent sleep problems, especially when affecting
                daily functioning, are worth discussing with a qualified
                healthcare professional.
              </p>
            </div>
          </div>

          <button
            className="button button-primary"
            style={{ marginTop: 18 }}
            onClick={() => toggleActivity('sleep')}
          >
            <Check size={16} />
            {completed.includes('sleep') ? 'Mark routine as incomplete' : 'Mark sleep routine completed'}
          </button>
        </div>
      )}

      <div className="section-heading" style={{ marginTop: 38 }}>
        <div>
          <div className="eyebrow">YOUR DAILY HABITS</div>
          <h2>My self-care tracker</h2>
        </div>
        <span className="date-label">
          <CalendarDays size={15} />
          {new Date().toLocaleDateString()}
        </span>
      </div>

      <div className="feature-card">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap'
        }}>
          <div>
            <h3>Your daily progress</h3>
            <p>{completed.length} of {selfCareActivities.length} activities completed</p>
          </div>
          <strong style={{ fontSize: 24, color: '#7953a8' }}>
            {progress}%
          </strong>
        </div>

        <div style={{
          height: 11,
          background: '#eee7f5',
          borderRadius: 20,
          overflow: 'hidden',
          margin: '16px 0 24px'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #b69bd6, #7953a8)',
            borderRadius: 20,
            transition: 'width 0.3s ease'
          }} />
        </div>

        {selfCareActivities.map(activity => (
          <label
            key={activity.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              padding: '13px 0',
              borderBottom: '1px solid #eee',
              cursor: 'pointer'
            }}
          >
            <input
              type="checkbox"
              checked={completed.includes(activity.id)}
              onChange={() => toggleActivity(activity.id)}
              style={{
                width: 18,
                height: 18,
                accentColor: '#7953a8',
                flexShrink: 0
              }}
            />
            <span style={{ flex: 1 }}>
              <strong style={{
                textDecoration: completed.includes(activity.id)
                  ? 'line-through'
                  : 'none',
                opacity: completed.includes(activity.id) ? 0.6 : 1
              }}>
                {activity.title}
              </strong>
              <small style={{ display: 'block', opacity: 0.7 }}>
                {activity.category}
              </small>
            </span>
            {completed.includes(activity.id) && (
              <Check size={18} color="#7953a8" />
            )}
          </label>
        ))}

        <button
          className="text-button"
          style={{ marginTop: 18 }}
          onClick={() => setCompleted([])}
        >
          Reset today's tracker
        </button>
      </div>

      <div className="soft-callout" style={{ marginTop: 24 }}>
        <Heart size={20} />
        <div>
          <strong>Self-care is not another task to get perfect.</strong>
          <p>
            You do not need to complete every activity. Even one small,
            meaningful step can be enough for today.
          </p>
        </div>
      </div>

      <p className="disclaimer" style={{ marginTop: 22 }}>
        These activities are general wellbeing practices, not treatments
        for mental health conditions. Stop an activity if it causes
        discomfort. Seek professional support when needed.
      </p>
    </div>
  )
}

function DiscoverCentre() {
  const [activeArea, setActiveArea] = useState('All')
  const [openCollection, setOpenCollection] = useState<string | null>(null)
  const [flippedMyth, setFlippedMyth] = useState<number | null>(null)

  const areas = [
    'All', 'School', 'Work', 'Relationships',
    'Parenting', 'Money', 'Identity', 'Grief'
  ]

  const collections = [
    {
      id: 'therapy',
      title: 'Starting therapy for the first time',
      area: 'Relationships',
      emoji: '🌱',
      description: 'A gentle introduction to seeking professional mental health support.',
      reads: [
        'What actually happens during a therapy session?',
        'How to find a mental health professional',
        'Questions you can ask your therapist'
      ],
      media: 'Listen: Understanding what therapy can offer',
      reflection: 'What would you want a therapist to understand about you?'
    },
    {
      id: 'friend',
      title: 'Supporting a friend who is struggling',
      area: 'Relationships',
      emoji: '💛',
      description: 'Learn how to listen, show compassion and offer meaningful support.',
      reads: [
        'How to listen without immediately giving advice',
        'Recognising when someone may need extra support',
        'How to encourage someone to seek help'
      ],
      media: 'Listen: The importance of being there for someone',
      reflection: 'How can you make someone feel heard without judging them?'
    },
    {
      id: 'exam',
      title: 'Finding calm during exam stress',
      area: 'School',
      emoji: '📚',
      description: 'Practical ways to manage academic pressure and protect your wellbeing.',
      reads: [
        'Why exams can make us feel overwhelmed',
        'Managing study pressure and expectations',
        'Balancing revision, sleep and rest'
      ],
      media: 'Listen: Managing stress during demanding study periods',
      reflection: 'What is one thing you can do differently to make studying feel manageable?'
    },
    {
      id: 'burnout',
      title: 'Understanding work burnout',
      area: 'Work',
      emoji: '🌤️',
      description: 'Recognise emotional exhaustion and explore healthier boundaries.',
      reads: [
        'What burnout can look and feel like',
        'The importance of boundaries at work',
        'Making space for recovery and rest'
      ],
      media: 'Listen: Understanding workplace wellbeing',
      reflection: 'Which part of your daily routine leaves you feeling most drained?'
    },
    {
      id: 'lonely',
      title: 'When you are feeling lonely',
      area: 'Relationships',
      emoji: '🫶',
      description: 'Understand loneliness and discover gentle ways to reconnect.',
      reads: [
        'Loneliness versus being alone',
        'Why connection matters for wellbeing',
        'Small steps towards building meaningful relationships'
      ],
      media: 'Listen: Finding connection and belonging',
      reflection: 'What kind of connection have you been missing lately?'
    },
    {
      id: 'money',
      title: 'When financial worries feel overwhelming',
      area: 'Money',
      emoji: '🌿',
      description: 'Explore the relationship between financial pressure and emotional wellbeing.',
      reads: [
        'How money worries can affect mental health',
        'Managing uncertainty and financial stress',
        'Separating your self-worth from your finances'
      ],
      media: 'Listen: Coping with uncertainty',
      reflection: 'What is within your control right now, even if it is something small?'
    },
    {
      id: 'grief',
      title: 'Understanding grief and loss',
      area: 'Grief',
      emoji: '🕊️',
      description: 'A compassionate space to understand loss and the many ways grief can feel.',
      reads: [
        'Why grief is different for everyone',
        'Making room for difficult emotions',
        'Finding support while grieving'
      ],
      media: 'Listen: Living with loss',
      reflection: 'What would being gentle with yourself look like today?'
    },
    {
      id: 'identity',
      title: 'Understanding yourself and your identity',
      area: 'Identity',
      emoji: '✨',
      description: 'Explore self-understanding, confidence and personal growth.',
      reads: [
        'Understanding your values',
        'Building a healthier relationship with yourself',
        'Navigating expectations and personal identity'
      ],
      media: 'Listen: The journey of self-discovery',
      reflection: 'Which personal value would you like to live by more intentionally?'
    },
    {
      id: 'parenting',
      title: 'The emotional side of parenting',
      area: 'Parenting',
      emoji: '🌷',
      description: 'Explore the emotional demands of parenting and the importance of self-care.',
      reads: [
        'Understanding parenting stress',
        'Making time for your own wellbeing',
        'Asking for help without feeling guilty'
      ],
      media: 'Listen: Parenting and emotional wellbeing',
      reflection: 'What support would make your responsibilities feel more manageable?'
    }
  ]

  const myths = [
    {
      myth: 'Therapy is only for people with serious mental health problems.',
      fact: 'Therapy can help people facing everyday stress, relationship difficulties, life transitions and personal growth, as well as mental health conditions.'
    },
    {
      myth: 'Talking about your feelings makes you weak.',
      fact: 'Recognising and expressing emotions can be a healthy part of emotional awareness and help-seeking.'
    },
    {
      myth: 'People with mental health conditions cannot live fulfilling lives.',
      fact: 'With appropriate support and treatment where needed, many people living with mental health conditions lead meaningful and fulfilling lives.'
    },
    {
      myth: 'You should always be happy to be mentally healthy.',
      fact: 'Mental wellbeing does not mean feeling happy all the time. It includes being able to experience and manage a range of emotions.'
    },
    {
      myth: 'Asking for help means you have failed.',
      fact: 'Seeking support is a constructive step towards addressing difficulties. Everyone needs support at different points in life.'
    }
  ]

  const stories = [
    {
      title: 'Learning to ask for help',
      category: 'Help-seeking',
      emoji: '🌱',
      text: 'I used to believe I had to handle every difficult situation alone. Over time, I began to understand that asking someone to listen was not a sign of failure. It was a way of taking care of myself.'
    },
    {
      title: 'The pressure to get everything right',
      category: 'Academic pressure',
      emoji: '📖',
      text: 'I became so focused on meeting expectations that I forgot to recognise how tired I was. Learning to take breaks helped me understand that my worth was not determined by my performance.'
    },
    {
      title: 'Finding connection again',
      category: 'Loneliness',
      emoji: '💛',
      text: 'There was a time when I felt disconnected even when surrounded by people. Small conversations and making time for meaningful relationships gradually helped me feel less alone.'
    }
  ]

  const resources = [
    {
      type: 'BOOK',
      title: 'The Happiness Trap',
      author: 'Russ Harris',
      description: 'An introduction to Acceptance and Commitment Therapy and ways to relate differently to difficult thoughts and feelings.'
    },
    {
      type: 'BOOK',
      title: 'Why Has Nobody Told Me This Before?',
      author: 'Dr Julie Smith',
      description: 'Accessible psychological ideas and practical tools for understanding everyday emotional challenges.'
    },
    {
      type: 'TALK',
      title: 'The power of vulnerability',
      author: 'Brené Brown · TED Talk',
      description: 'An exploration of vulnerability, courage and human connection.'
    },
    {
      type: 'PODCAST',
      title: 'The Happiness Lab',
      author: 'Dr Laurie Santos',
      description: 'Explores psychological research and what it can teach us about wellbeing.'
    }
  ]

  const selected = collections.find(item => item.id === openCollection)
  const visibleCollections = activeArea === 'All'
    ? collections
    : collections.filter(item => item.area === activeArea)

  return (
    <div className="page-panel discover-centre">
      <div className="eyebrow">MINDSPACE LIBRARY</div>
      <h1>Explore. Understand. Grow.</h1>
      <p className="page-intro">
        A thoughtful space to discover ideas, learn about mental wellbeing
        and find perspectives that help you understand yourself and others.
        Explore at your own pace.
      </p>

      {selected ? (
        <div className="discover-detail">
          <button className="text-button" onClick={() => setOpenCollection(null)}>
            ← Back to Discover
          </button>
          <div className="discover-detail-hero">
            <span className="discover-large-emoji">{selected.emoji}</span>
            <div className="eyebrow">CURATED COLLECTION · {selected.area.toUpperCase()}</div>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
          </div>

          <h3>Explore this collection</h3>
          <div className="discover-reading-list">
            {selected.reads.map((read, index) => (
              <div className="discover-reading-item" key={read}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{read}</p>
                <span>📖</span>
              </div>
            ))}
          </div>

          <div className="discover-resource-highlight">
            <div className="eyebrow">LISTEN & REFLECT</div>
            <h3>🎧 {selected.media}</h3>
            <p>Use this topic as a starting point for further exploration.</p>
          </div>

          <div className="discover-reflection">
            <div className="eyebrow">A MOMENT FOR YOURSELF</div>
            <h3>Take a moment to reflect</h3>
            <p>{selected.reflection}</p>
            <button
              className="secondary-button"
              onClick={() => setOpenCollection(null)}
            >
              Finish exploring
            </button>
          </div>
        </div>
      ) : (
        <>
          <section className="discover-section">
            <div className="discover-section-heading">
              <div>
                <div className="eyebrow">HANDPICKED FOR REAL LIFE</div>
                <h2>Explore curated collections</h2>
                <p>Thoughtful guides for situations you may recognise.</p>
              </div>
            </div>

            <div className="discover-area-filters">
              {areas.map(area => (
                <button
                  key={area}
                  className={`discover-filter ${activeArea === area ? 'active' : ''}`}
                  onClick={() => setActiveArea(area)}
                >
                  {area}
                </button>
              ))}
            </div>

            <div className="discover-collection-grid">
              {visibleCollections.map(item => (
                <button
                  className="discover-collection-card"
                  key={item.id}
                  onClick={() => setOpenCollection(item.id)}
                >
                  <span className="discover-card-emoji">{item.emoji}</span>
                  <span className="discover-card-category">{item.area}</span>
                  <strong>{item.title}</strong>
                  <span className="discover-card-description">{item.description}</span>
                  <span className="discover-card-link">Explore collection →</span>
                </button>
              ))}
            </div>
          </section>

          <section className="discover-section">
            <div className="eyebrow">LET'S CHALLENGE SOME ASSUMPTIONS</div>
            <h2>Myths vs facts</h2>
            <p className="discover-section-intro">
              Mental health is surrounded by misconceptions. Tap a card to discover the facts.
            </p>

            <div className="discover-myth-grid">
              {myths.map((item, index) => (
                <button
                  className={`discover-myth-card ${flippedMyth === index ? 'revealed' : ''}`}
                  key={item.myth}
                  onClick={() => setFlippedMyth(flippedMyth === index ? null : index)}
                >
                  {flippedMyth === index ? (
                    <>
                      <span className="discover-myth-label">✓ THE FACT</span>
                      <strong>{item.fact}</strong>
                      <span className="discover-card-link">Tap to see myth</span>
                    </>
                  ) : (
                    <>
                      <span className="discover-myth-label">✦ MYTH</span>
                      <strong>{item.myth}</strong>
                      <span className="discover-card-link">Reveal the fact →</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="discover-section">
            <div className="eyebrow">YOU ARE NOT ALONE</div>
            <h2>Stories and voices</h2>
            <p className="discover-section-intro">
              Illustrative first-person stories inspired by common experiences.
              These are not real testimonials.
            </p>

            <div className="discover-story-grid">
              {stories.map(story => (
                <article className="discover-story-card" key={story.title}>
                  <span className="discover-card-emoji">{story.emoji}</span>
                  <span className="discover-card-category">{story.category}</span>
                  <h3>{story.title}</h3>
                  <p>“{story.text}”</p>
                </article>
              ))}
            </div>
          </section>

          <section className="discover-section">
            <div className="eyebrow">LEARN SOMETHING NEW</div>
            <h2>Books, podcasts and talks</h2>
            <p className="discover-section-intro">
              A small selection of resources worth exploring.
            </p>

            <div className="discover-resource-grid">
              {resources.map(resource => (
                <article className="discover-resource-card" key={resource.title}>
                  <span className="discover-card-category">{resource.type}</span>
                  <h3>{resource.title}</h3>
                  <p className="discover-resource-author">{resource.author}</p>
                  <p>{resource.description}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="soft-callout">
            <span>🌿</span>
            <div>
              <strong>Explore without pressure</strong>
              <p>
                You do not have to read everything or figure everything out today.
                Take what is useful and return whenever you need to.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function Scale({ label, value, onChange, left, right }: {
  label: string
  value: number
  onChange: (v: number) => void
  left: string
  right: string
}) {
  return (
    <div className="form-group">
      <div className="scale-heading"><label>{label}</label><strong>{value}/5</strong></div>
      <input type="range" min="1" max="5" value={value} onChange={e => onChange(Number(e.target.value))} />
      <div className="scale-labels"><span>{left}</span><span>{right}</span></div>
    </div>
  )
}

function Feature({ icon: Icon, title, text, action, onClick }: {
  icon: typeof Heart
  title: string
  text: string
  action: string
  onClick: () => void
}) {
  return (
    <div className="feature-card">
      <div className="feature-icon"><Icon size={20} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="text-button" onClick={onClick}>{action} <ArrowRight size={15} /></button>
    </div>
  )
}

function Theory({ title, contributor, detail, tag }: {
  title: string
  contributor: string
  detail: string
  tag: string
}) {
  return (
    <button className="theory-card">
      <div className="theory-symbol"><Brain size={20} /></div>
      <div className="theory-content">
        <span className="theory-tag">{tag}</span>
        <h3>{title}</h3>
        <small>{contributor}</small>
        <p>{detail}</p>
      </div>
      <ArrowRight className="theory-arrow" size={18} />
    </button>
  )
}

function ComingSoon({ title, eyebrow, description }: {
  title: string
  eyebrow: string
  description: string
}) {
  return (
    <div className="page-panel">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p className="page-intro">{description}</p>
      <div className="coming-card">
        <div className="coming-icon"><Sparkles size={25} /></div>
        <h3>Thoughtfully in progress</h3>
        <p>We're building this experience with care, reliable information and your privacy in mind.</p>
      </div>
    </div>
  )
}

export default App