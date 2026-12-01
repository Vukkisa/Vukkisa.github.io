import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/**
 * Concept 3: AI Command Center, as a small illustrated studio. A round-headed developer in a
 * beanie (the same line-drawn style as the project cards) works at a desk. Four corners of the room
 * show the four areas of work: GenAI & RAG, Speech AI, Computer Vision, Data & SQL.
 *
 * Everything is drawn from the project descriptions. No logs, no metrics, no results.
 *
 * Motion (CSS and one tiny Web Animation, only with prefers-reduced-motion: no-preference):
 *  - the developer breathes, blinks, and types in short bursts, with long pauses between,
 *  - each corner has its own small story, which plays only while that corner is active,
 *  - the corners take turns on a slow tour; hovering, focusing or tapping one takes over, and the
 *    developer looks at it and nods.
 * The tour stops when the figure is hovered or off screen. A wide and a tall drawing are swapped
 * with CSS, so phones get a re-arranged scene instead of a shrunken one.
 */
type Key = 'gen' | 'speech' | 'cv' | 'data'
type Tone = 'live' | 'progress' | 'done' | 'plain'
type Area = { key: Key; title: string; status: string; tone: Tone; text: string }

const AREAS: Area[] = [
  { key: 'gen', title: 'GenAI & RAG', status: 'Live demo', tone: 'live',
    text: 'KnowYourRules answers Telangana motor-vehicle questions only from approved sources, with citations. If the sources do not support an answer, it declines.' },
  { key: 'speech', title: 'Speech AI', status: 'In progress', tone: 'progress',
    text: 'At AiSpry I built the local pipeline and am fine-tuning Indic-Conformer on noisy railway audio. Still in progress: no error rates measured yet.' },
  { key: 'cv', title: 'Computer Vision', status: 'Complete', tone: 'done',
    text: 'AI Surveillance: you draw a zone on a camera feed, YOLOv8 finds people, and every intrusion saves a clip, a snapshot and a CSV log entry.' },
  { key: 'data', title: 'Data & SQL', status: 'Experience', tone: 'plain',
    text: 'Two and a half years as a Data Developer at TCS, working on telecom billing systems, before the move into AI and data science.' },
]
const INTRO = 'A small studio where I build and test AI systems. Hover or tap a corner to see what happens there.'

/* ---------- the developer ---------- */

function Developer() {
  return (
    <g className="cc-dev" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* desk lamp */}
      <g className="cc-ink">
        <path d="M214 302V292 M214 292L222 262 L246 252" />
        <path d="M238 254L250 244L264 256L250 264Z" className="cc-fill" />
        <circle cx="251" cy="255" r="2.2" className="cc-accdot" />
      </g>

      <g className="cc-body">
        {/* hoodie */}
        <path d="M268 264L271 200Q300 182 329 200L332 264" className="cc-fill" />
        <path d="M292 198V212 M308 198V212" className="cc-ink" />
        <path d="M284 240H316" className="cc-acc" />

        {/* arms: forearms tap in short bursts */}
        <g className="cc-ink">
          <path d="M274 204L262 240" />
          <path d="M326 204L338 240" />
          <path d="M262 240L284 268" className="cc-arm cc-arm-l" />
          <path d="M338 240L316 268" className="cc-arm cc-arm-r" />
        </g>

        {/* head: it turns toward the active corner; the nod group is moved by a tiny Web Animation */}
        <g transform="translate(0 15)"><g className="cc-head">
          <g className="cc-nod">
            <path d="M294 168V192 M306 168V192" className="cc-ink" />
            <circle cx="300" cy="150" r="19" className="cc-fill" />
            <path d="M281 146Q281 124 300 124Q319 124 319 146Z" className="cc-beanie" />
            <path d="M281 146H319" className="cc-ink" />
            <circle cx="300" cy="121" r="3.2" className="cc-accdot" />
            <g className="cc-eyes">
              <circle cx="293" cy="153" r="2.6" className="cc-eye" />
              <circle cx="307" cy="153" r="2.6" className="cc-eye" />
              <circle cx="293" cy="153" r="1.5" className="cc-pup" />
              <circle cx="307" cy="153" r="1.5" className="cc-pup" />
            </g>
            <path d="M294 160q6 5 12 0" className="cc-ink" />
          </g>
        </g></g>
      </g>

      {/* laptop, seen from behind */}
      <rect x="262" y="258" width="76" height="44" rx="4" className="cc-card" />
      <circle cx="300" cy="280" r="4.5" className="cc-accdot" />

      {/* desk */}
      <rect x="196" y="302" width="208" height="8" rx="2" className="cc-card" />
      <path d="M212 310V400 M388 310V400" className="cc-ink" />

      {/* mug */}
      <g className="cc-ink">
        <path d="M366 288H384V302H366Z" className="cc-fill" />
        <path d="M384 292Q391 292 391 297Q391 301 384 300" />
        <path d="M371 283Q369 279 372 276 M378 283Q376 279 379 276" className="cc-steam" />
      </g>
    </g>
  )
}

/* ---------- the four corners (each drawn in a 180 x 150 box) ---------- */

function GenCorner() {
  return (
    <g>
      {/* the pile of documents */}
      <g className="cc-ink" transform="translate(18 44)">
        <g transform="rotate(-6 17 22)"><rect width="34" height="44" rx="3" className="cc-card" /><path d="M7 12H27 M7 20H27 M7 28H20" /></g>
        <g transform="rotate(5 17 22)"><rect width="34" height="44" rx="3" className="cc-card" /><path d="M7 12H27 M7 20H27 M7 28H20" /></g>
      </g>
      {/* the knowledge space the pages travel into */}
      <circle cx="128" cy="62" r="34" className="cc-acc cc-dash" />
      <g className="cc-ink">
        <path d="M116 50L140 48 M140 48L130 66 M116 50L130 66 M130 66L112 76 M130 66L146 76 M112 76L146 76" className="cc-soft" />
        <circle cx="116" cy="50" r="3" className="cc-card" />
        <circle cx="140" cy="48" r="3" className="cc-card" />
        <circle cx="112" cy="76" r="3" className="cc-card" />
        <circle cx="146" cy="76" r="3" className="cc-card" />
        <circle cx="130" cy="66" r="3.6" className="cc-accdot cc-node" />
      </g>
      {/* a page in flight */}
      <g className="cc-fly"><rect x="60" y="52" width="13" height="17" rx="2" className="cc-accfill" /></g>
      {/* the little assistant */}
      <g className="cc-ink cc-assist">
        <path d="M83 84V78" /><circle cx="83" cy="76" r="2.2" className="cc-accdot cc-ant" />
        <rect x="72" y="84" width="22" height="16" rx="5" className="cc-fill" />
        <circle cx="78" cy="92" r="1.6" className="cc-ink-fill" /><circle cx="88" cy="92" r="1.6" className="cc-ink-fill" />
        <rect x="74" y="102" width="18" height="12" rx="4" className="cc-fill" />
        <path d="M74 106L63 100" className="cc-pat" />
      </g>
    </g>
  )
}

function SpeechCorner() {
  return (
    <g>
      {/* microphone on a stand */}
      <g className="cc-ink">
        <ellipse cx="50" cy="112" rx="16" ry="4" className="cc-fill" />
        <path d="M50 108V84" />
        <path d="M36 62Q36 84 50 84Q64 84 64 62" />
        <rect x="40" y="38" width="20" height="36" rx="10" className="cc-fill" />
        <path d="M42 52H58 M42 60H58" className="cc-soft" />
      </g>
      {/* sound waves, one after another */}
      <g className="cc-acc">
        <path d="M70 48Q80 57 70 66" className="cc-wave" style={{ ['--w' as string]: 0 }} />
        <path d="M78 40Q94 57 78 74" className="cc-wave" style={{ ['--w' as string]: 1 }} />
        <path d="M86 32Q108 57 86 82" className="cc-wave" style={{ ['--w' as string]: 2 }} />
      </g>
      {/* a small listener with headphones */}
      <g className="cc-ink cc-bob">
        <circle cx="142" cy="72" r="14" className="cc-fill" />
        <path d="M129 72Q129 55 142 55Q155 55 155 72" />
        <rect x="125" y="67" width="6" height="12" rx="3" className="cc-accfill" />
        <rect x="153" y="67" width="6" height="12" rx="3" className="cc-accfill" />
        <circle cx="137" cy="74" r="1.6" className="cc-ink-fill" /><circle cx="147" cy="74" r="1.6" className="cc-ink-fill" />
        <path d="M138 80q4 3 8 0" />
        <path d="M128 108Q128 90 142 88Q156 90 156 108" className="cc-fill" />
      </g>
    </g>
  )
}

function CvCorner() {
  return (
    <g>
      {/* camera on a tripod */}
      <g className="cc-ink">
        <path d="M42 88V98 M42 98L30 124 M42 98L54 124 M42 98V124" />
        <rect x="22" y="60" width="40" height="28" rx="5" className="cc-fill" />
        <rect x="28" y="54" width="12" height="6" rx="1.5" className="cc-fill" />
        <circle cx="62" cy="74" r="9" className="cc-accfill" />
        <circle cx="62" cy="74" r="3.5" className="cc-ink-fill" />
      </g>
      <path d="M72 74L104 71" className="cc-soft cc-dash" />
      {/* the thing being detected */}
      <g className="cc-ink">
        <circle cx="130" cy="54" r="7" className="cc-fill" />
        <path d="M118 96V76Q130 66 142 76V96 M130 70V96" />
      </g>
      {/* scanning frame */}
      <g className="cc-acc cc-brk">
        <path d="M104 46V38H112 M148 38H156V46 M156 96V104H148 M112 104H104V96" />
      </g>
      <text x="106" y="32" className="cc-t cc-t-acc">detected</text>
      <path d="M106 40H154" className="cc-acc cc-scan" />
    </g>
  )
}

function DataCorner() {
  return (
    <g>
      {/* the database */}
      <g className="cc-ink">
        <path d="M16 52V94A20 6 0 0 0 56 94V52" className="cc-fill" />
        <ellipse cx="36" cy="52" rx="20" ry="6" className="cc-fill" />
        <path d="M16 68A20 6 0 0 0 56 68 M16 82A20 6 0 0 0 56 82" />
      </g>
      {/* data objects moving along to the grid */}
      <path d="M62 74H100" className="cc-soft cc-dash" />
      <g className="cc-blocks">
        <rect x="62" y="70" width="8" height="8" rx="1.5" className="cc-accfill cc-blk" style={{ ['--b' as string]: 0 }} />
        <rect x="76" y="70" width="8" height="8" rx="1.5" className="cc-accfill cc-blk" style={{ ['--b' as string]: 1 }} />
        <rect x="90" y="70" width="8" height="8" rx="1.5" className="cc-accfill cc-blk" style={{ ['--b' as string]: 2 }} />
      </g>
      {/* the structured grid of rows */}
      <g className="cc-ink">
        <rect x="104" y="44" width="62" height="54" rx="4" className="cc-card" />
        <rect x="104" y="44" width="62" height="13" rx="4" className="cc-accfill" />
        <path d="M104 71H166 M104 85H166 M124.7 44V98 M145.3 44V98" className="cc-soft" />
        <rect x="125.5" y="72" width="19" height="12" className="cc-accfill cc-cell" />
      </g>
    </g>
  )
}

const CORNERS: Record<Key, () => ReactNode> = { gen: GenCorner, speech: SpeechCorner, cv: CvCorner, data: DataCorner }

/* ---------- one corner as an interactive station ---------- */

type StationProps = {
  area: Area; i: number; x: number; y: number; s: number; on: boolean
  hot: (k: Key | null) => void; pick: (k: Key) => void
}
function Station({ area, i, x, y, s, on, hot, pick }: StationProps) {
  const Art = CORNERS[area.key]
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(area.key) }
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g
        className="cc-st"
        data-st={area.key}
        data-on={on}
        style={{ ['--i' as string]: i }}
        tabIndex={0}
        role="button"
        aria-pressed={on}
        aria-label={`${area.title}, ${area.status}. ${area.text}`}
        onMouseEnter={() => hot(area.key)}
        onMouseLeave={() => hot(null)}
        onFocus={() => hot(area.key)}
        onBlur={() => hot(null)}
        onClick={() => pick(area.key)}
        onKeyDown={onKey}
      >
        <g className="cc-in">
          <g className="cc-float">
            <rect width="180" height="150" rx="14" className="cc-frame" />
            <Art />
            <text x="14" y="138" className="cc-t cc-t-title">{area.title}</text>
            <circle cx="164" cy="16" r="3.5" className="cc-dot" data-tone={area.tone} />
          </g>
        </g>
      </g>
    </g>
  )
}

/* ---------- the two drawings ---------- */

type SceneProps = { cls: string; active: Key | null; hot: (k: Key | null) => void; pick: (k: Key) => void }

function Cables({ active }: { active: Key | null }) {
  // Thin cables from the laptop to each corner; the active one carries a slow signal.
  const D: Record<Key, string> = {
    gen: 'M262 282C232 282 236 98 196 98',
    speech: 'M338 282C368 282 364 98 404 98',
    cv: 'M262 290C236 290 232 325 196 325',
    data: 'M338 290C364 290 368 325 404 325',
  }
  return (
    <g className="cc-cables" aria-hidden="true">
      {(Object.keys(D) as Key[]).map(k => (
        <g key={k} data-on={active === k}>
          <path d={D[k]} className="cc-cable" />
          <path d={D[k]} pathLength="100" className="cc-cable-sig" />
        </g>
      ))}
    </g>
  )
}

function WideScene({ cls, active, hot, pick }: SceneProps) {
  const pos: [number, number][] = [[16, 16], [404, 16], [16, 250], [404, 250]]
  return (
    <svg viewBox="0 0 600 420" className={`cc-svg ${cls}`} role="group" aria-label="An illustrated developer studio with four work areas" data-look={active ?? 'none'}>
      <path d="M16 400H584" className="cc-soft" />
      <Cables active={active} />
      <Developer />
      {AREAS.map((a, i) => <Station key={a.key} area={a} i={i} x={pos[i][0]} y={pos[i][1]} s={1} on={active === a.key} hot={hot} pick={pick} />)}
    </svg>
  )
}

function TallScene({ cls, active, hot, pick }: SceneProps) {
  // The developer and desk on top, the four corners in a 2 x 2 grid below, each at 160 x 133.
  const pos: [number, number][] = [[6, 322], [174, 322], [6, 467], [174, 467]]
  return (
    <svg viewBox="0 0 340 610" className={`cc-svg ${cls}`} role="group" aria-label="An illustrated developer studio with four work areas" data-look={active ?? 'none'}>
      <path d="M16 305H324" className="cc-soft" />
      <g transform="translate(-130 -95)"><Developer /></g>
      {AREAS.map((a, i) => <Station key={a.key} area={a} i={i} x={pos[i][0]} y={pos[i][1]} s={0.889} on={active === a.key} hot={hot} pick={pick} />)}
    </svg>
  )
}

/* ---------- the figure ---------- */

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

export function AICommandCenterHero() {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState<Key | null>(null)
  const [pinned, setPinned] = useState<Key | null>(null)
  const [tour, setTour] = useState(0)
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

  const touring = playing && !reduce && !hold && visible && pinned === null
  useEffect(() => {
    if (!touring) return
    const id = window.setInterval(() => setTour(t => (t + 1) % AREAS.length), 4500)
    return () => window.clearInterval(id)
  }, [touring])

  // Priority: what the visitor points at, then what they chose, then the tour (never with reduced motion).
  const active: Key | null = hovered ?? pinned ?? (playing && !reduce ? AREAS[tour].key : null)
  const area = AREAS.find(a => a.key === active) ?? null

  // The developer nods once whenever the active corner changes.
  useEffect(() => {
    if (reduce || !active || !root.current) return
    root.current.querySelectorAll<SVGGElement>('.cc-nod').forEach(el =>
      el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(2.5px)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }))
  }, [active, reduce])

  return (
    <figure
      ref={root}
      className="surface cc"
      aria-label="Illustrated developer studio"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <div className="cc-head-row">
        <p className="t-kicker">The studio</p>
        {pinned !== null
          ? <button type="button" className="cc-ctl" onClick={() => setPinned(null)}>{reduce ? 'Clear selection' : 'Back to tour'}</button>
          : !reduce && <button type="button" className="cc-ctl" onClick={() => setPlaying(p => !p)} aria-pressed={!playing}>{playing ? 'Pause tour' : 'Play tour'}</button>}
      </div>

      <div className="cc-stage">
        <WideScene cls="cc-wide" active={active} hot={setHovered} pick={setPinned} />
        <TallScene cls="cc-tall" active={active} hot={setHovered} pick={setPinned} />
      </div>

      <figcaption className="cc-cap" aria-live="polite">
        {area ? (
          <>
            <p className="cc-cap-h"><span className="cc-cap-name">{area.title}</span><span className="cc-status" data-tone={area.tone}>{area.status}</span></p>
            <p className="cc-cap-p">{area.text}</p>
          </>
        ) : (
          <p className="cc-cap-p">{INTRO}</p>
        )}
        <p className="cc-cap-note">An illustration drawn from my project descriptions. No live data and no results are shown.</p>
      </figcaption>
    </figure>
  )
}
