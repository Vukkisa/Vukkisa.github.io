/**
 * Concept 2: data → intelligence. Three lanes, one per project: a messy input, the stages the
 * project really runs (named in its case study), and the structured output. An illustration of the
 * method, not of results. The "lit" highlight walks through each lane's steps; it exists only for
 * prefers-reduced-motion: no-preference and pauses off screen. At rest every step is visible.
 */
const LANES = [
  { project: 'Railway speech recognition', input: 'Railway audio', stages: ['Denoise', 'Segment', 'Transcribe'], output: 'Transcript' },
  { project: 'KnowYourRules', input: 'Telangana legal text', stages: ['Retrieve', 'Answer', 'Validate'], output: 'Cited answer, or a decline' },
  { project: 'AI Surveillance', input: 'Camera feed', stages: ['Detect', 'Zone check', 'Record'], output: 'Clip and CSV log' },
]

// Fixed offsets so the "messy" dots look the same on every load.
const SCATTER: [number, number][] = [[3, 6], [17, 24], [9, 14], [31, 4], [24, 20], [40, 12], [47, 27], [36, 26], [13, 28]]
const ALIGNED: [number, number][] = [4, 12, 20, 28, 36, 44].flatMap(x => [8, 16, 24].map(y => [x, y] as [number, number])).slice(0, 9)

function Dots({ pts, cls }: { pts: [number, number][]; cls: string }) {
  return (
    <svg viewBox="0 0 52 32" className={`hl-dots ${cls}`} aria-hidden="true" focusable="false">
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" />)}
    </svg>
  )
}

export function DataIntelligenceHero() {
  return (
    <figure className="surface hl-pad" aria-labelledby="hl-data-cap">
      <ol className="hl-lanes" aria-label="How each project turns input into output">
        {LANES.map((lane, li) => (
          <li key={lane.project} className="hl-lane" style={{ ['--lane' as string]: li }}>
            <p className="t-kicker hl-lane-k">{lane.project}</p>
            <div className="hl-row">
              <div className="hl-chip hl-io" style={{ ['--k' as string]: 0 }}>
                <Dots pts={SCATTER} cls="hl-messy" />
                <span>{lane.input}</span>
              </div>
              <span className="hl-arrow hl-edge" aria-hidden="true" />
              {lane.stages.map((s, si) => (
                <span key={s} className="hl-contents">
                  {si > 0 && <span className="hl-arrow" aria-hidden="true" />}
                  <div className="hl-chip hl-stage" style={{ ['--k' as string]: si + 1 }}>{s}</div>
                </span>
              ))}
              <span className="hl-arrow hl-edge" aria-hidden="true" />
              <div className="hl-chip hl-io" style={{ ['--k' as string]: 4 }}>
                <Dots pts={ALIGNED} cls="hl-tidy" />
                <span>{lane.output}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <figcaption id="hl-data-cap" className="hl-cap">
        <span className="t-kicker">Illustration</span>
        <p className="hl-capnote">Scattered dots are raw input, aligned dots are structured output. Stage names come from each project’s case study. No results are shown.</p>
      </figcaption>
    </figure>
  )
}
