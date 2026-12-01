// Earlier diagram-style take on concept 1 (a hub with four labelled nodes). Kept for reference and unused; the playground shows the illustrated world in AIEcosystemHero.tsx.
/**
 * Concept 1: AI Ecosystem. One central "AI Builder" node and four areas of work, joined by thin
 * links. It is an illustration drawn from the project descriptions: no results, no live data.
 *
 * Motion (all transform, opacity or dash-offset, so it stays cheap):
 *  - the centre breathes slowly,
 *  - a short signal travels from the centre along each link,
 *  - the four areas take turns being lit, on one shared 16s loop with soft ramps (no reset),
 *  - the status dots pulse gently.
 * Hovering or focusing an area lights its link. Everything is defined only for
 * prefers-reduced-motion: no-preference, and pauses off screen (the parent is a [data-loop] area).
 * A wide drawing and a tall drawing are swapped with CSS so phones never get overlapping or tiny text.
 */
type Tone = 'live' | 'progress' | 'done' | 'plain'
type Area = { title: string; status: string; tone: Tone; lines: [string, string] }

// Each line is a fact already on the site: KnowYourRules, the AiSpry internship, AI Surveillance, TCS.
const AREAS: Area[] = [
  { title: 'GenAI & RAG', status: 'Live demo', tone: 'live', lines: ['Grounded answers with', 'citations (KnowYourRules)'] },
  { title: 'Speech AI', status: 'In progress', tone: 'progress', lines: ['Fine-tuning for noisy', 'railway audio (internship)'] },
  { title: 'Computer Vision', status: 'Complete', tone: 'done', lines: ['YOLOv8 zone-intrusion', 'detection (AI Surveillance)'] },
  { title: 'Data & SQL', status: 'Experience', tone: 'plain', lines: ['Telecom billing data', 'work as a Data Developer'] },
]

type Layout = { w: number; h: number; hub: { x: number; y: number }; hr: number; mw: number; mh: number; pos: { x: number; y: number }[]; tree: boolean }

const WIDE: Layout = {
  w: 600, h: 340, hub: { x: 300, y: 170 }, hr: 46, mw: 208, mh: 76, tree: false,
  pos: [{ x: 112, y: 64 }, { x: 488, y: 64 }, { x: 112, y: 276 }, { x: 488, y: 276 }],
}
const TALL: Layout = {
  w: 340, h: 480, hub: { x: 170, y: 58 }, hr: 40, mw: 296, mh: 76, tree: true,
  pos: [{ x: 190, y: 160 }, { x: 190, y: 252 }, { x: 190, y: 344 }, { x: 190, y: 436 }],
}

function link(l: Layout, p: { x: number; y: number }) {
  const { hub } = l
  if (l.tree) {
    const ex = p.x - l.mw / 2
    return `M${hub.x} ${hub.y} C14 ${hub.y} 14 ${p.y} ${ex} ${p.y}`
  }
  const ex = p.x + (p.x < hub.x ? l.mw / 2 : -l.mw / 2)
  const mx = (hub.x + ex) / 2
  return `M${hub.x} ${hub.y} C${mx} ${hub.y} ${mx} ${p.y} ${ex} ${p.y}`
}

function Scene({ l, cls }: { l: Layout; cls: string }) {
  return (
    <svg viewBox={`0 0 ${l.w} ${l.h}`} className={`hl-eco ${cls} hl-svg`} role="group" aria-label="AI Builder and its four areas of work">
      {AREAS.map((a, i) => {
        const p = l.pos[i]
        const d = link(l, p)
        return (
          <g key={a.title} className="hl-mod" style={{ ['--i' as string]: i }} tabIndex={0} role="group" aria-label={`${a.title}: ${a.lines.join(' ')}. ${a.status}.`}>
            <path d={d} className="hl-line" />
            <path d={d} className="hl-line-hot" />
            <path d={d} pathLength="100" className="hl-signal" />
            <g transform={`translate(${p.x - l.mw / 2} ${p.y - l.mh / 2})`}>
              <rect width={l.mw} height={l.mh} rx="10" className="hl-box" />
              <rect width={l.mw} height={l.mh} rx="10" className="hl-box-lit" />
              <text x="14" y="26" className="hl-t hl-t-title">{a.title}</text>
              <text x={l.mw - 28} y="25" textAnchor="end" className="hl-t hl-t-tag">{a.status}</text>
              <circle cx={l.mw - 16} cy="21.5" r="3.5" className="hl-dot" data-tone={a.tone} />
              <text x="14" y="46" className="hl-t hl-t-tag hl-t-desc">{a.lines[0]}</text>
              <text x="14" y="61" className="hl-t hl-t-tag hl-t-desc">{a.lines[1]}</text>
            </g>
          </g>
        )
      })}

      <g transform={`translate(${l.hub.x} ${l.hub.y})`} className="hl-center" aria-hidden="true">
        <circle r={l.hr + 14} className="hl-ring" />
        <circle r={l.hr + 6} className="hl-halo" />
        <circle r={l.hr} className="hl-hub" />
        <text y="-2" textAnchor="middle" className="hl-t hl-t-hub">AI</text>
        <text y="15" textAnchor="middle" className="hl-t hl-t-hub">Builder</text>
      </g>
    </svg>
  )
}

export function AIEcosystemMapHero() {
  return (
    <figure className="surface hl-pad" aria-labelledby="hl-eco-cap">
      <Scene l={WIDE} cls="hl-wide" />
      <Scene l={TALL} cls="hl-tall" />
      <figcaption id="hl-eco-cap" className="hl-cap">
        <span className="t-kicker">Illustration</span>
        <p className="hl-capnote">Hover or focus an area to light its link. Each line comes from my project descriptions. No results are shown.</p>
      </figcaption>
    </figure>
  )
}
