import './ecosystem.css'
import { type KeyboardEvent, type ReactNode } from 'react'
import { useTour } from './useTour'
import { Character, type CharacterId } from './BuilderCharacters'

/**
 * Concept 1: AI Ecosystem, as a small illustrated world. "AI Builder" (the same round-headed,
 * beanie-wearing character as the project cartoons) stands on a platform in the middle. Four small
 * floating islands surround them, one per area of work, each with its own props and its own mascot:
 * GenAI & RAG (books and a retrieval assistant), Speech AI (a microphone and a listener),
 * Computer Vision (a camera character scanning a crate), Data & SQL (database cylinders and a data
 * character). Thin paths join the islands to the centre.
 *
 * It is an illustration drawn from the project descriptions: no results, no live data.
 *
 * Motion (CSS and one tiny Web Animation, only with prefers-reduced-motion: no-preference):
 *  - AI Builder breathes, blinks and sways a little,
 *  - a sparse signal runs along each path,
 *  - the islands take turns on a slow tour. Each one starts a 5-second exchange between AI Builder
 *    and the island: AI Builder reacts first (a lean, a look), something small travels between
 *    them, the island responds, AI Builder reacts to the result, then settles back to idle.
 *    Every island has its own action: GenAI hands over a page that gets filed into a knowledge
 *    node; Speech sends a sound that becomes a transcript; Vision gets scanned for by a bracket
 *    that identifies the crate; Data sends blocks that get arranged into a grid,
 *  - hovering, focusing or tapping an island takes over from the tour.
 * Only the four islands are interactive. A wide and a tall drawing are swapped with CSS, so phones
 * get a re-arranged scene instead of a shrunken one.
 */
type Key = 'gen' | 'speech' | 'cv' | 'data'
type Tone = 'live' | 'progress' | 'done' | 'plain'
type World = { key: Key; title: string; status: string; tone: Tone; text: string }

const WORLDS: World[] = [
  { key: 'gen', title: 'GenAI & RAG', status: 'Live demo', tone: 'live',
    text: 'KnowYourRules answers Telangana motor-vehicle questions only from approved sources, with citations. If the sources do not support an answer, it declines.' },
  { key: 'speech', title: 'Speech AI', status: 'In progress', tone: 'progress',
    text: 'At AiSpry I built the local pipeline and am fine-tuning Indic-Conformer on noisy railway audio. Still in progress: no error rates measured yet.' },
  { key: 'cv', title: 'Computer Vision', status: 'Complete', tone: 'done',
    text: 'AI Surveillance: you draw a zone on a camera feed, YOLOv8 finds people, and every intrusion saves a clip, a snapshot and a CSV log entry.' },
  { key: 'data', title: 'Data & SQL', status: 'Experience', tone: 'plain',
    text: 'Two and a half years as a Data Developer at TCS, working on telecom billing systems, before the move into AI and data science.' },
]
const KEYS = WORLDS.map(w => w.key)
const INTRO = 'Four worlds I build in, around one builder. Hover or tap an island to look inside.'

/* ---------- the four islands (each drawn in a 200 x 172 box) ---------- */

/** The ground of each island has its own silhouette: a shelf, a round stage, a scanning pad, a tile. */
function Ground({ kind }: { kind: Key }) {
  if (kind === 'gen') return (
    <>
      <path d="M16 126L22 142Q100 150 178 142L184 126" className="eb-bowl" />
      <path d="M14 112Q14 104 24 103H176Q186 104 186 112L184 122Q182 130 172 131H28Q18 130 16 122Z" className="eb-isle" />
      <path d="M22 125H178" className="eb-soft" />
    </>
  )
  if (kind === 'speech') return (
    <>
      <path d="M24 120V134Q100 158 176 134V120" className="eb-bowl" />
      <ellipse cx="100" cy="120" rx="76" ry="16" className="eb-isle" />
      <ellipse cx="100" cy="120" rx="54" ry="10.5" className="eb-soft eb-dash" />
    </>
  )
  if (kind === 'cv') return (
    <>
      <path d="M12 118V127L30 141H170L188 127V118" className="eb-bowl" />
      <path d="M12 118L30 104H170L188 118L170 132H30Z" className="eb-isle" />
      <path d="M22 118H34 M166 118H178" className="eb-soft" />
    </>
  )
  return (
    <>
      <path d="M14 124V132Q14 142 24 142H176Q186 142 186 132V124" className="eb-bowl" />
      <rect x="14" y="104" width="172" height="26" rx="8" className="eb-isle" />
      <path d="M57 104V130 M100 104V130 M143 104V130" className="eb-soft" />
    </>
  )
}

function GenWorld() {
  return (
    <g>
      <Ground kind="gen" />
      {/* a shelf of books, some standing, one leaning */}
      <g className="eb-ink">
        <rect x="22" y="80" width="9" height="35" rx="1.6" className="eb-accfill" />
        <rect x="32" y="88" width="8" height="27" rx="1.6" className="eb-fill" />
        <rect x="41" y="76" width="10" height="39" rx="1.6" className="eb-chip" />
        <rect x="52" y="86" width="8" height="29" rx="1.6" className="eb-card" />
        <g transform="rotate(13 70 116)"><rect x="62" y="90" width="8" height="26" rx="1.6" className="eb-fill" /></g>
        <path d="M22 92H31 M41 88H51 M32 98H40 M52 96H60" className="eb-soft" />
      </g>
      {/* the knowledge node: the biggest thing here, with the pages' destination at its heart */}
      <g className="eb-kn">
        <path d="M148 48L127 34 M148 48L167 34 M148 48L172 58 M148 48L153 72 M148 48L130 64" className="eb-soft" />
        <path d="M127 34L167 34 M130 64L153 72" className="eb-soft" />
        <circle cx="127" cy="34" r="3.2" className="eb-card" /><circle cx="167" cy="34" r="3.2" className="eb-card" />
        <circle cx="172" cy="58" r="3.2" className="eb-card" /><circle cx="153" cy="72" r="3.2" className="eb-card" /><circle cx="130" cy="64" r="3.2" className="eb-card" />
        <circle cx="148" cy="48" r="6.4" className="eb-accdot eb-core" />
      </g>
      {/* the little retrieval assistant, bookish glasses and all */}
      <g className="eb-mascot">
        <rect x="91" y="97" width="18" height="21" rx="6.5" className="eb-fill" />
        <path d="M95 106H105" className="eb-acc" />
        <circle cx="100" cy="85" r="9.6" className="eb-fill" />
        <path d="M91.6 80.4Q100 74 108.4 80.4" className="eb-ink" />
        <circle cx="96.4" cy="85.6" r="3.4" className="eb-ink" /><circle cx="103.6" cy="85.6" r="3.4" className="eb-ink" /><path d="M99.8 85.6H100.2" className="eb-ink" />
        <circle cx="96.4" cy="85.6" r=".95" className="eb-ink-fill" /><circle cx="103.6" cy="85.6" r=".95" className="eb-ink-fill" />
        <path d="M97.6 91q2.4 1.8 4.8 0" className="eb-ink" />
        <g className="eb-hold"><path d="M108 103L115 99" className="eb-ink" /><rect x="113" y="89" width="10" height="13" rx="1.5" className="eb-card" /><path d="M115.5 94H120.5 M115.5 98H119" className="eb-soft" /></g>
      </g>
    </g>
  )
}

function SpeechWorld() {
  return (
    <g>
      <Ground kind="speech" />
      {/* microphone on a stand */}
      <g className="eb-ink">
        <ellipse cx="44" cy="117" rx="13" ry="3.4" className="eb-fill" />
        <path d="M44 114V92 M32 74Q32 92 44 92Q56 92 56 74" />
        <rect x="35" y="48" width="18" height="34" rx="9" className="eb-fill" />
        <path d="M37 59H51 M37 66H51" className="eb-soft" />
      </g>
      <g className="eb-acc">
        <path d="M62 56Q70 64 62 72" className="eb-wave" style={{ ['--w' as string]: 0 }} />
        <path d="M68 50Q82 64 68 78" className="eb-wave" style={{ ['--w' as string]: 1 }} />
        <path d="M74 44Q94 64 74 84" className="eb-wave" style={{ ['--w' as string]: 2 }} />
      </g>
      {/* the listener: a hand cupped to the headphones, a raised brow, shoulders */}
      <g className="eb-mascot eb-listener">
        <path d="M129 118Q129 98 142 96Q155 98 155 118Z" className="eb-fill" />
        <path d="M134 108H150" className="eb-acc" />
        <path d="M152 108Q159 101 155.4 92" className="eb-ink" /><circle cx="155.2" cy="90.6" r="2.3" className="eb-fill" />
        <circle cx="142" cy="84" r="9.6" className="eb-fill" />
        <path d="M132.4 84Q132.4 70 142 70Q151.6 70 151.6 84" className="eb-ink" />
        <rect x="128.6" y="79.6" width="5.6" height="10.4" rx="2.8" className="eb-accfill" />
        <rect x="149.8" y="79.6" width="5.6" height="10.4" rx="2.8" className="eb-accfill eb-ear" />
        <path d="M136.6 81.6L140.4 80.8 M143.6 80.2L147.6 81.2" className="eb-ink" style={{ strokeWidth: 1.3 }} />
        <circle cx="139" cy="85.2" r="1.3" className="eb-ink-fill" /><circle cx="145" cy="85.2" r="1.3" className="eb-ink-fill" />
        <path d="M139.2 89.8q2.8 2.2 5.6 0" className="eb-ink" />
      </g>
    </g>
  )
}

function CvWorld() {
  return (
    <g>
      <Ground kind="cv" />
      {/* the thing being detected: a parcel with a tape stripe and a label, easy to read */}
      <g className="eb-ink">
        <path d="M127 99H159V120H127Z" className="eb-fill" />
        <path d="M127 99L134 92H166L159 99 M159 99L166 92V113L159 120" className="eb-fill" />
        <path d="M143 99V120 M137.5 92.4L143 99L150 92" className="eb-acc" />
        <rect x="130" y="108" width="10" height="7" rx="1" className="eb-card" /><path d="M132 111H138 M132 113.4H136" className="eb-soft" />
      </g>
      {/* the scanning frame, moving gently around it */}
      <g className="eb-brk">
        <path d="M118 94V85H127 M166 85H175V94 M175 118V127H166 M127 127H118V118" className="eb-acc" />
        <path d="M119 101H174" className="eb-acc eb-scan" />
      </g>
      <text x="146" y="79" textAnchor="middle" className="eb-tiny eb-tag">detected</text>
      <path d="M78 90H114" className="eb-soft eb-dash" />
      {/* the camera character on its tripod */}
      <g className="eb-mascot eb-cam">
        <path d="M55 106L48 119 M62 106V120 M69 106L76 119" className="eb-ink" />
        <path d="M46 94L40 102 M78 94L84 102" className="eb-ink" />
        <rect x="52" y="68" width="12" height="6" rx="1.5" className="eb-fill" />
        <rect x="46" y="74" width="32" height="32" rx="8" className="eb-fill" />
        <circle cx="62" cy="90" r="11" className="eb-accfill" />
        <circle className="eb-flash" cx="62" cy="90" r="11" />
        <g className="eb-iris"><circle cx="62" cy="90" r="5" className="eb-ink-fill" /><circle cx="60.3" cy="88.3" r="1.3" className="eb-hl" /></g>
      </g>
    </g>
  )
}

function DataWorld() {
  return (
    <g>
      <Ground kind="data" />
      {/* the database, with status lights */}
      <g className="eb-ink">
        <path d="M44 78V106A16 5 0 0 0 76 106V78" className="eb-fill" />
        <ellipse cx="60" cy="78" rx="16" ry="5" className="eb-fill" />
        <path d="M44 91A16 5 0 0 0 76 91 M44 101A16 5 0 0 0 76 101" />
      </g>
      {[0, 1, 2].map(i => <circle key={i} cx="52" cy={86 + i * 10} r="1.9" className="eb-led" style={{ ['--l' as string]: i }} />)}
      {/* data flowing in */}
      <path d="M14 58Q44 58 58 72" className="eb-soft eb-dash" />
      {[0, 1, 2].map(i => <rect key={i} x="12" y="55" width="6" height="6" rx="1.2" className="eb-accfill eb-cube" style={{ ['--c' as string]: i }} />)}
      {/* the sorted results: a tray of blocks in rows */}
      <g className="eb-ink">
        <rect x="83" y="90" width="44" height="28" rx="3" className="eb-card" />
        {[0, 1, 2, 3].map(c => (
          <g key={c}>
            <rect x={87 + c * 10} y="94" width="7" height="9" rx="1.2" className={c % 2 ? 'eb-chip' : 'eb-accfill'} />
            <rect x={87 + c * 10} y="105" width="7" height="9" rx="1.2" className={c % 2 ? 'eb-accfill' : 'eb-chip'} />
          </g>
        ))}
      </g>
      {/* the data character: a cylinder for a hat, a little grid card to hand */}
      <g className="eb-mascot eb-datamas">
        <rect x="140" y="97" width="16" height="20" rx="6" className="eb-fill" />
        <path d="M143 106H153" className="eb-acc" />
        <circle cx="148" cy="86" r="9" className="eb-fill" />
        <path d="M141 74V80A7 2.5 0 0 0 155 80V74" className="eb-accfill" /><ellipse cx="148" cy="74" rx="7" ry="2.5" className="eb-accfill" />
        <path d="M143.4 83.6L146.4 83 M149.6 83L152.6 83.6" className="eb-ink" style={{ strokeWidth: 1.2 }} />
        <circle cx="145" cy="87" r="1.3" className="eb-ink-fill" /><circle cx="151" cy="87" r="1.3" className="eb-ink-fill" />
        <path d="M145.5 91.5q2.5 2 5 0" className="eb-ink" />
        <g className="eb-hold"><path d="M156 103H159" className="eb-ink" /><rect x="159" y="96" width="18" height="14" rx="2" className="eb-card" />
          <path d="M159 101H177 M159 105.5H177 M165 96V110 M171 96V110" className="eb-soft" /><rect x="165.5" y="101.5" width="5" height="4" className="eb-accfill eb-cell" /></g>
      </g>
    </g>
  )
}

const ART: Record<Key, () => ReactNode> = { gen: GenWorld, speech: SpeechWorld, cv: CvWorld, data: DataWorld }

/* ---------- an island as an interactive station ---------- */

type IslandProps = {
  world: World; i: number; x: number; y: number; s: number; on: boolean
  hot: (k: Key | null) => void; pick: (k: Key) => void
}
function Island({ world, i, x, y, s, on, hot, pick }: IslandProps) {
  const Art = ART[world.key]
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(world.key) }
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g
        className="eb-world"
        data-w={world.key}
        data-on={on}
        style={{ ['--i' as string]: i }}
        tabIndex={0}
        role="button"
        aria-pressed={on}
        aria-label={`${world.title}, ${world.status}. ${world.text}`}
        onMouseEnter={() => hot(world.key)}
        onMouseLeave={() => hot(null)}
        onFocus={() => hot(world.key)}
        onBlur={() => hot(null)}
        onClick={() => pick(world.key)}
        onKeyDown={onKey}
      >
        <rect x="0" y="0" width="200" height="172" className="eb-hit" />
        <g className="eb-in"><g className="eb-float">
          <Art />
          <text x="100" y="170" textAnchor="middle" className="eb-label">{world.title}</text>
        </g></g>
      </g>
    </g>
  )
}

/* ---------- the exchange between AI Builder and the active island ---------- */

type Pt = { x: number; y: number }
type Layout = { builder: Pt; bs: number; islands: Pt[]; is: number; vertical: boolean }
const WIDE: Layout = { builder: { x: 320, y: 330 }, bs: 1, islands: [{ x: 20, y: 8 }, { x: 420, y: 8 }, { x: 20, y: 262 }, { x: 420, y: 262 }], is: 1, vertical: false }
const TALL: Layout = { builder: { x: 170, y: 234 }, bs: 0.95, islands: [{ x: 4, y: 262 }, { x: 180, y: 262 }, { x: 4, y: 412 }, { x: 180, y: 412 }], is: 0.78, vertical: true }

/** Where each exchange starts on its island (in the island's own 200 x 172 box): the assistant's page, the microphone's waves, the crate, the cylinders. */
const ANCHOR: Record<Key, Pt> = { gen: { x: 118, y: 96 }, speech: { x: 66, y: 62 }, cv: { x: 143, y: 106 }, data: { x: 76, y: 90 } }
/** Where it meets the desk AI Builder sits behind (the laptop in the middle, the desk top either side), in AI Builder's own coordinates. */
const HAND: Record<Key, Pt> = { gen: { x: -46, y: -60 }, speech: { x: 30, y: -84 }, cv: { x: -60, y: -58 }, data: { x: 58, y: -60 } }

function travel(l: Layout, k: Key): string {
  const i = KEYS.indexOf(k)
  const s = { x: (l.islands[i].x + ANCHOR[k].x * l.is - l.builder.x) / l.bs, y: (l.islands[i].y + ANCHOR[k].y * l.is - l.builder.y) / l.bs }
  const h = HAND[k]
  const f = (n: number) => n.toFixed(1)
  if (l.vertical) {
    const my = (s.y + h.y) / 2
    return `M${f(s.x)} ${f(s.y)}C${f(s.x)} ${f(my)} ${f(h.x)} ${f(my)} ${f(h.x)} ${f(h.y)}`
  }
  const mx = (s.x + h.x) / 2
  return `M${f(s.x)} ${f(s.y)}C${f(mx)} ${f(s.y)} ${f(mx)} ${f(h.y)} ${f(h.x)} ${f(h.y)}`
}

/**
 * The little objects of each exchange, in AI Builder's coordinates and drawn on top of everything:
 * a thing that travels (starting on the island and ending at AI Builder's hand, or the other way
 * round for the scan) and a small prop beside AI Builder where it ends up. Hidden at rest.
 */
function Exchange({ l }: { l: Layout }) {
  const path = (k: Key) => ({ offsetPath: `path("${travel(l, k)}")` })
  return (
    <g transform={`translate(${l.builder.x} ${l.builder.y}) scale(${l.bs})`} className="eb-cx" aria-hidden="true" pointerEvents="none">
      {/* What he is thinking about: a small bubble above his head, with the active world's symbol */}
      <g transform="translate(36 -176)" className="eb-tb">
        <circle cx="-14" cy="16" r="2.2" className="eb-card" /><circle cx="-19" cy="21" r="1.4" className="eb-card" />
        <rect x="-16" y="-12" width="32" height="24" rx="8" className="eb-card" />
        <g className="eb-tb-i eb-tb-gen"><rect x="-5" y="-7" width="10" height="14" rx="1.5" className="eb-accfill" /><path d="M-2.5 -3H2.5 M-2.5 0.5H1" className="eb-acc" /></g>
        <g className="eb-tb-i eb-tb-speech"><rect x="-2.6" y="-8" width="5.2" height="9.5" rx="2.6" className="eb-accfill" /><path d="M-5.4 -1Q-5.4 5 0 5Q5.4 5 5.4 -1 M0 5V8" className="eb-acc" /></g>
        <g className="eb-tb-i eb-tb-cv"><path d="M-7 -3V-7H-3 M3 -7H7V-3 M7 3V7H3 M-3 7H-7V3" className="eb-acc" /><circle r="1.8" className="eb-accdot" /></g>
        <g className="eb-tb-i eb-tb-data">{[[-5.5, -5.5], [0.5, -5.5], [-5.5, 0.5], [0.5, 0.5]].map(([x, y], c) => <rect key={c} x={x} y={y} width="5" height="5" rx="1" className="eb-accfill" />)}</g>
      </g>

      {/* GenAI & RAG: a page arrives and is filed into a knowledge node */}
      <g className="eb-trav eb-trav-gen" style={path('gen')}>
        <rect x="-5" y="-6.5" width="10" height="13" rx="1.5" className="eb-accfill" /><path d="M-2.5 -2H2.5 M-2.5 1.5H1" className="eb-acc" />
      </g>
      <g transform="translate(-58 -100)"><g className="eb-prop eb-prop-gen">
        <path d="M0 0L-8 -7 M0 0L8 -6 M0 0L7 7" className="eb-soft" />
        <circle cx="-8" cy="-7" r="2" className="eb-card" /><circle cx="8" cy="-6" r="2" className="eb-card" /><circle cx="7" cy="7" r="2" className="eb-card" />
        <circle r="3.4" className="eb-accdot eb-pcore" />
      </g></g>

      {/* Speech AI: a sound arrives and turns into a transcript-like card */}
      <g className="eb-trav eb-trav-speech" style={path('speech')}>
        <path d="M2 -4Q-2 0 2 4 M-2 -7Q-8 0 -2 7 M-6 -10Q-14 0 -6 10" className="eb-acc" />
      </g>
      <g transform="translate(58 -122)"><g className="eb-prop eb-prop-speech">
        <rect x="-13" y="-10" width="26" height="20" rx="3" className="eb-card" />
        {[-5, 0, 5].map((y, i) => <path key={i} d={`M-8 ${y}H${i === 2 ? 2 : 8}`} className="eb-acc eb-tline" style={{ ['--t' as string]: i }} />)}
      </g></g>

      {/* Computer Vision: a scan goes out, and the crate comes back identified */}
      <g className="eb-trav eb-trav-cv" style={path('cv')}>
        <path d="M-8 -4V-8H-4 M4 -8H8V-4 M8 4V8H4 M-4 8H-8V4" className="eb-acc" /><circle r="1.6" className="eb-accdot" />
      </g>
      <g transform="translate(-60 -88)"><g className="eb-prop eb-prop-cv">
        <path d="M-6 -2H6V9H-6Z M-6 -2L-3 -6H9L6 -2 M6 -2L9 -6V5L6 9" className="eb-fill" />
        <path d="M-12 -9V-13H-8 M8 -13H12V-9 M12 9V13H8 M-8 13H-12V9" className="eb-acc eb-pbrk" />
      </g></g>

      {/* Data & SQL: blocks arrive one by one and are arranged into a grid */}
      {[0, 1, 2].map(c => (
        <g key={c} className="eb-trav eb-trav-data" style={{ ...path('data'), ['--c' as string]: c }}>
          <rect x="-3" y="-3" width="6" height="6" rx="1.2" className="eb-accfill" />
        </g>
      ))}
      <g transform="translate(60 -92)"><g className="eb-prop eb-prop-data">
        <rect x="-14" y="-10" width="28" height="20" rx="3" className="eb-card" />
        <path d="M-14 0H14 M-5 -10V10 M5 -10V10" className="eb-soft" />
        {[[-12, -8], [-3, -8], [7, -8]].map(([x, y], c) => <rect key={c} x={x} y={y} width="7" height="7" className="eb-cellfill" style={{ ['--c' as string]: c }} />)}
      </g></g>
    </g>
  )
}

/* ---------- the two drawings ---------- */

type SceneProps = { cls: string; character: CharacterId; active: Key | null; hot: (k: Key | null) => void; pick: (k: Key) => void }

function Paths({ d, active }: { d: Record<Key, string>; active: Key | null }) {
  return (
    <g aria-hidden="true">
      {KEYS.map((k, i) => (
        <g key={k} data-on={active === k} style={{ ['--i' as string]: i }}>
          <path d={d[k]} className="eb-path" />
          <path d={d[k]} pathLength="100" className="eb-sig" />
        </g>
      ))}
    </g>
  )
}

function WideScene({ cls, character, active, hot, pick }: SceneProps) {
  const d: Record<Key, string> = {
    gen: 'M248 330C208 300 214 190 216 138',
    speech: 'M392 330C432 300 426 190 424 138',
    cv: 'M250 340C236 360 236 392 216 392',
    data: 'M390 340C404 360 404 392 424 392',
  }
  return (
    <svg viewBox="0 0 640 440" className={`eb-svg ${cls}`} role="group" aria-label="AI Builder in the middle of four worlds: GenAI and RAG, Speech AI, Computer Vision, Data and SQL" data-look={active ?? 'none'}>
      <Paths d={d} active={active} />
      <g transform="translate(320 330)"><Character id={character} /></g>
      {WORLDS.map((w, i) => <Island key={w.key} world={w} i={i} x={WIDE.islands[i].x} y={WIDE.islands[i].y} s={1} on={active === w.key} hot={hot} pick={pick} />)}
      <Exchange l={WIDE} />
    </svg>
  )
}

function TallScene({ cls, character, active, hot, pick }: SceneProps) {
  const d: Record<Key, string> = {
    gen: 'M170 254V334H156',
    speech: 'M170 254V334H184',
    cv: 'M170 254V484H156',
    data: 'M170 254V484H184',
  }
  return (
    <svg viewBox="0 0 340 560" className={`eb-svg ${cls}`} role="group" aria-label="AI Builder in the middle of four worlds: GenAI and RAG, Speech AI, Computer Vision, Data and SQL" data-look={active ?? 'none'}>
      <Paths d={d} active={active} />
      <g transform="translate(170 234) scale(.95)"><Character id={character} /></g>
      {WORLDS.map((w, i) => <Island key={w.key} world={w} i={i} x={TALL.islands[i].x} y={TALL.islands[i].y} s={TALL.is} on={active === w.key} hot={hot} pick={pick} />)}
      <Exchange l={TALL} />
    </svg>
  )
}

/* ---------- the figure ---------- */

export function AIEcosystemHero() {
  const t = useTour(KEYS)
  const character: CharacterId = 'dev'
  const world = WORLDS.find(w => w.key === t.active) ?? null

  return (
    <figure
      ref={t.ref}
      className="surface eb"
      aria-label="Illustrated AI ecosystem"
      onMouseEnter={() => t.setHold(true)}
      onMouseLeave={() => t.setHold(false)}
    >
      <div className="eb-row">
        <p className="t-kicker">The ecosystem</p>
        {t.pinned !== null
          ? <button type="button" className="eb-ctl" onClick={() => t.setPinned(null)}>{t.reduce ? 'Clear selection' : 'Back to tour'}</button>
          : !t.reduce && <button type="button" className="eb-ctl" onClick={() => t.setPlaying(p => !p)} aria-pressed={!t.playing}>{t.playing ? 'Pause tour' : 'Play tour'}</button>}
      </div>

      <div className="eb-stage">
        <WideScene cls="eb-wide" character={character} active={t.active} hot={t.setHovered} pick={t.setPinned} />
        <TallScene cls="eb-tall" character={character} active={t.active} hot={t.setHovered} pick={t.setPinned} />
      </div>

      <figcaption className="eb-cap" aria-live="polite">
        {world ? (
          <>
            <p className="eb-cap-h"><span className="eb-cap-name">{world.title}</span><span className="eb-status" data-tone={world.tone}>{world.status}</span></p>
            <p className="eb-cap-p">{world.text}</p>
          </>
        ) : (
          <p className="eb-cap-p">{INTRO}</p>
        )}
        <p className="eb-cap-note">An illustration drawn from my project descriptions. No live data and no results are shown.</p>
      </figcaption>
    </figure>
  )
}
