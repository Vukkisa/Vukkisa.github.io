// Earlier console-style take on concept 3. Kept for reference; the playground now shows the illustrated studio in AICommandCenterHero.tsx.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { projects } from '../data/content'

/**
 * Concept 3: a console that steps through the four projects. Everything shown is read from the
 * project data (status, problem, my part, tools, case-study steps). Nothing is live telemetry.
 * It auto-advances only with motion allowed, only while visible, and stops when hovered, focused,
 * paused, or when the visitor picks a project themselves.
 */
const TONE: Record<string, string> = { done: 'Complete', progress: 'In progress', live: 'Live demo' }

function useReducedMotion() {
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

export function AICommandCenterConsoleHero() {
  const reduce = useReducedMotion()
  const [pos, setPos] = useState({ sel: 0, step: 0 })
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(true)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = playing && !reduce && !hold && visible
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setPos(p => {
        const n = projects[p.sel].caseStudy.steps.length
        return p.step + 1 < n ? { sel: p.sel, step: p.step + 1 } : { sel: (p.sel + 1) % projects.length, step: 0 }
      })
    }, 1300)
    return () => window.clearInterval(id)
  }, [running])

  const pick = (sel: number) => { setPlaying(false); setPos({ sel, step: 0 }) }
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (pos.sel + d + projects.length) % projects.length
    pick(n)
    document.getElementById(`hl-proj-${n}`)?.focus()
  }

  const p = projects[pos.sel]
  const steps = p.caseStudy.steps
  const showStep = !reduce && playing

  return (
    <section
      ref={root}
      className="surface hl-cc"
      aria-label="Project console"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="hl-cc-head">
        <p className="t-kicker">Project console</p>
        {!reduce && (
          <button type="button" onClick={() => setPlaying(v => !v)} aria-pressed={!playing} className="hl-cc-pause">
            {playing ? 'Pause' : 'Play'}
          </button>
        )}
      </div>

      <div className="hl-cc-body">
        <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="hl-cc-list" onKeyDown={onKey}>
          {projects.map((x, i) => (
            <button
              key={x.id}
              id={`hl-proj-${i}`}
              type="button"
              role="tab"
              aria-selected={i === pos.sel}
              aria-controls="hl-cc-panel"
              tabIndex={i === pos.sel ? 0 : -1}
              onClick={() => pick(i)}
              className="hl-cc-row"
            >
              <span className="hl-cc-title">{x.title}</span>
              <span className="hl-status" data-tone={x.status.tone}>{TONE[x.status.tone]}</span>
              <span className="hl-bar" aria-hidden="true"><i style={{ transform: `scaleX(${i === pos.sel ? (showStep ? (pos.step + 1) / steps.length : 1) : 0})` }} /></span>
            </button>
          ))}
        </div>

        <div id="hl-cc-panel" role="tabpanel" aria-labelledby={`hl-proj-${pos.sel}`} className="hl-cc-panel" key={p.id}>
          <h2 className="hl-cc-h">{p.title}</h2>
          <p className="hl-cc-sub">{p.subtitle}</p>
          <p className="hl-cc-ctx">{p.context}</p>

          <dl className="hl-cc-dl">
            <div><dt className="t-kicker">Problem</dt><dd>{p.problem}</dd></div>
            <div><dt className="t-kicker">My part</dt><dd>{p.contribution}</dd></div>
          </dl>

          <ol className="hl-steps" aria-label="How it works">
            {steps.map((s, i) => (
              <li key={s.name} data-on={showStep ? i === pos.step : undefined} data-done={showStep ? i < pos.step : undefined}>{s.name}</li>
            ))}
          </ol>

          <ul className="hl-tools" aria-label="Tools">
            {p.tools.map(t => <li key={t} className="hl-tool">{t}</li>)}
          </ul>
        </div>
      </div>

      <p className="hl-cc-foot">Read from my project descriptions. Not live data, and no results are shown.</p>
    </section>
  )
}
