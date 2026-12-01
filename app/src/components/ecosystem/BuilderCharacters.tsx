import type { ReactNode } from 'react'

/**
 * Candidate looks for AI Builder, all drawn around the feet at 0,0 and all using the same rig, so any
 * of them can be dropped into the ecosystem scene without touching the animation:
 *   .eb-lean > .eb-act > .eb-sway   the whole body (lean, exchange moves, breathing)
 *   .eb-arm-l/-r > .eb-hand-l/-r    arms, pivoting at the shoulders (-22,-116) and (22,-116)
 *   .eb-head > .eb-nod              the head, pivoting at the neck
 *   .eb-eyes > .eb-gaze, .eb-pup    blinking, widening and where the eyes look
 *   .eb-smile                       the mouth
 * Each arm is about 47 units long and ends near (-4,47) / (4,47), which is where the objects of the
 * exchange meet the hand. Colours come from the theme tokens, so every theme and accent works.
 *
 * "classic" is the original character, kept unchanged as the fallback. A, B and C are the new
 * studies: A a hand-drawn hoodie developer, B a minimal geometric editorial figure, C a playful
 * but professional one.
 */
export type CharacterId = 'dev' | 'me' | 'mehp' | 'refined' | 'classic' | 'a' | 'b' | 'c'

/** The platform and the body groups that the animation moves. */
function Shell({ children, bench, front, me = false }: { children: ReactNode; bench?: ReactNode; front?: ReactNode; me?: boolean }) {
  return (
    <g className={`eb-builder eb-human${me ? ' eb-me' : ''}`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="4" rx="76" ry="14" className="eb-ground" />
      <ellipse cx="0" cy="4" rx="58" ry="9.5" className="eb-soft eb-dash" />
      {bench}
      <g className="eb-lean"><g className="eb-act"><g className="eb-sway">{children}</g></g></g>
      {front}
    </g>
  )
}

/** Both arms from one drawing of the left arm (the right is its mirror image). */
function Arms({ art }: { art: ReactNode }) {
  return (
    <>
      <g transform="translate(-22 -116)"><g className="eb-arm eb-arm-l"><g className="eb-hand eb-hand-l">{art}</g></g></g>
      <g transform="translate(22 -116)"><g className="eb-arm eb-arm-r"><g className="eb-hand eb-hand-r"><g transform="scale(-1 1)">{art}</g></g></g></g>
    </>
  )
}

/** The head group: it turns toward the active island and nods. The neck base is at y = -124 in here. */
function Head({ children }: { children: ReactNode }) {
  return <g transform="translate(0 4)"><g className="eb-head"><g className="eb-nod">{children}</g></g></g>
}

/** An arm as an outlined tube (outline first, then the fills, so the joints merge). */
function Tube({ cloth, w, rolled = false, hand }: { cloth: 'cloth' | 'chip'; w: number; rolled?: boolean; hand: ReactNode }) {
  const upper = 'M0 0L-9 24'
  const fore = 'M-9 24L-4 41'
  const wf = rolled ? w - 3 : w
  // a short line across the arm at the elbow, where the sleeve is rolled up
  const h = w / 2 + 1.3
  const cuff = `M${(-9 - 0.94 * h).toFixed(1)} ${(24 - 0.35 * h).toFixed(1)}L${(-9 + 0.94 * h).toFixed(1)} ${(24 + 0.35 * h).toFixed(1)}`
  return (
    <>
      <path d={upper} strokeWidth={w + 2.6} className="eb-tube-o" />
      <path d={fore} strokeWidth={wf + 2.6} className="eb-tube-o" />
      <path d={fore} strokeWidth={wf} className={rolled ? 'eb-tube-skin' : `eb-tube-${cloth}`} />
      <path d={upper} strokeWidth={w} className={`eb-tube-${cloth}`} />
      {rolled && <path d={cuff} className="eb-thin" />}
      {hand}
    </>
  )
}

/** Two eyes. The gaze group widens, the pupils move with CSS. */
function Eyes({ x, y, rx, ry, pr, children }: { x: number; y: number; rx: number; ry: number; pr?: number; children?: ReactNode }) {
  return (
    <g className="eb-eyes">
      <g className="eb-gaze">
        <ellipse cx={-x} cy={y} rx={rx} ry={ry} className="eb-eye" /><ellipse cx={x} cy={y} rx={rx} ry={ry} className="eb-eye" />
        <circle cx={-x} cy={y} r={pr ?? Math.min(rx, ry) * 0.55} className="eb-pup" /><circle cx={x} cy={y} r={pr ?? Math.min(rx, ry) * 0.55} className="eb-pup" />
      </g>
      {children}
    </g>
  )
}

export function ClassicBuilder() {
  return (
    <g className="eb-builder" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="4" rx="76" ry="14" className="eb-ground" />
      <ellipse cx="0" cy="4" rx="58" ry="9.5" className="eb-soft eb-dash" />

      <g className="eb-lean"><g className="eb-act"><g className="eb-sway">
        {/* legs and shoes */}
        <path d="M-15 -64V-5H-3V-64 M3 -64V-5H15V-64" className="eb-fill" />
        <path d="M-17 -3Q-9 -9 -2 -3Q-9 1 -17 -3Z M2 -3Q9 -9 17 -3Q9 1 2 -3Z" className="eb-ink-fill" />

        {/* arms: pivot at each shoulder, they reach toward the active island */}
        <g transform="translate(-22 -116)"><g className="eb-arm eb-arm-l"><g className="eb-hand eb-hand-l">
          <path d="M0 0L-9 24L-4 46" className="eb-ink" /><circle cx="-4" cy="47" r="3.2" className="eb-fill" />
        </g></g></g>
        <g transform="translate(22 -116)"><g className="eb-arm eb-arm-r"><g className="eb-hand eb-hand-r">
          <path d="M0 0L9 24L4 46" className="eb-ink" /><circle cx="4" cy="47" r="3.2" className="eb-fill" />
        </g></g></g>

        {/* hoodie */}
        <path d="M-22 -64L-25 -118Q0 -136 25 -118L22 -64Z" className="eb-fill" />
        <path d="M-22 -68H22" className="eb-acc" />
        <path d="M-5 -122V-104 M5 -122V-104" className="eb-ink" />

        {/* head: it turns toward the active island, and nods once on a change */}
        <g transform="translate(0 4)"><g className="eb-head"><g className="eb-nod">
          <path d="M-5 -134V-124 M5 -134V-124" className="eb-ink" />
          <circle cx="0" cy="-150" r="17" className="eb-fill" />
          <path d="M-17 -154Q-17 -176 0 -176Q17 -176 17 -154Z" className="eb-beanie" />
          <path d="M-17 -154H17" className="eb-ink" />
          <circle cx="0" cy="-179" r="3" className="eb-accdot" />
          <g className="eb-eyes"><g className="eb-gaze">
            <circle cx="-6.5" cy="-148" r="2.4" className="eb-eye" /><circle cx="6.5" cy="-148" r="2.4" className="eb-eye" />
            <circle cx="-6.5" cy="-148" r="1.3" className="eb-pup" /><circle cx="6.5" cy="-148" r="1.3" className="eb-pup" />
          </g></g>
          <path d="M-5 -141q5 4.5 10 0" className="eb-ink eb-smile" />
        </g></g></g>
      </g></g></g>
    </g>
  )
}


/* ---------- A: hand-drawn hoodie developer ---------- */

const MITTEN = (
  <>
    <path d="M-8.6 40.5Q-10.5 48 -6 51.4Q-0.8 53 0.6 47L-0.4 40.5Z" className="eb-skin" />
    <path d="M-8.4 44Q-11.6 44.6 -10.6 48" className="eb-thin" />
  </>
)

/** The hand-drawn developer's face: round glasses, a swept messy fringe, one raised brow, a smirk, a pencil behind the ear. */
function HeadA() {
  return (
    <Head>
      <path d="M-5.5 -136V-122H5.5V-136Z" className="eb-skin" />
      {/* ears, then the head, then a messy swept fringe with a cowlick */}
      <path d="M-15.3 -152Q-19.5 -151 -18 -145.5Q-16.8 -143.5 -15 -145 M15.3 -152Q19.5 -151 18 -145.5Q16.8 -143.5 15 -145" className="eb-skin" />
      <path d="M-15.5 -150Q-15.5 -168 0 -168Q15.5 -168 15.5 -150Q15.5 -131 0 -131Q-15.5 -131 -15.5 -150Z" className="eb-skin" />
      <path d="M-16.5 -152Q-19 -173 -3 -172.5Q13 -175 17 -160Q10 -167 1 -165Q-8 -163 -12 -152Z" className="eb-hair" />
      <path d="M1 -172.5Q6 -181 12 -174Q7.5 -171.5 1 -172.5Z" className="eb-hair" />
      <path d="M15.2 -157L19 -166" className="eb-acc" strokeWidth="2.2" />
      {/* brows: one a little raised, for the confident, amused look */}
      <path d="M-10 -156Q-6.5 -158 -2.8 -156.2 M3 -158.2Q7 -161 11 -157.4" className="eb-brow" />
      <Eyes x={6.2} y={-149} rx={2.4} ry={2.2} />
      <circle cx="-6.2" cy="-149" r="5.6" className="eb-glass" /><circle cx="6.2" cy="-149" r="5.6" className="eb-glass" />
      <path d="M-0.6 -149.6Q0 -150.6 0.6 -149.6 M-11.8 -149.8L-15.2 -150.4 M11.8 -149.8L15.2 -150.4" className="eb-glass" />
      <path d="M0.6 -148Q3 -144.5 0 -143" className="eb-fline" />
      <path d="M-4.2 -138.6Q1.5 -135.2 6.4 -139.6" className="eb-fline eb-smile" />
    </Head>
  )
}

function CharacterA() {
  return (
    <Shell>
      {/* trousers with rolled cuffs, sneakers with an accent stripe; weight on the left leg */}
      <path d="M-17 -64L-15 -9H-3L-2 -64" className="eb-fill" />
      <path d="M2 -64L5 -9H17L17 -64" className="eb-fill" />
      <path d="M-15.4 -18H-2.8 M4.8 -18H16.6" className="eb-thin" />
      <ellipse cx="-9.5" cy="-3" rx="9" ry="5.4" className="eb-ink-fill" /><ellipse cx="11.5" cy="-3" rx="9" ry="5.4" className="eb-ink-fill" />
      <path d="M-16 -4.6Q-9.5 -8 -3 -4.6 M5 -4.6Q11.5 -8 18 -4.6" className="eb-acc" />

      <Arms art={<Tube cloth="cloth" w={9.6} rolled hand={MITTEN} />} />

      {/* hoodie: soft shoulders, a kangaroo pocket, the hood bunched round the neck, drawstrings */}
      <path d="M-24 -63Q-28 -96 -23 -112Q-12 -121 0 -120Q12 -121 23 -112Q28 -96 24 -63Q0 -57 -24 -63Z" className="eb-cloth" />
      <path d="M-14 -83Q0 -89 14 -83L12 -68Q0 -64 -12 -68Z" className="eb-thin" />
      <path d="M-12 -122Q-15 -131 -6 -132Q0 -127 6 -132Q15 -131 12 -122Q0 -117 -12 -122Z" className="eb-cloth" />
      <path d="M-4 -119Q-5.5 -106 -4.2 -97 M4 -119Q5.5 -106 4.2 -97" className="eb-thin" />
      <circle cx="-4.2" cy="-96" r="1.3" className="eb-ink-fill" /><circle cx="4.2" cy="-96" r="1.3" className="eb-ink-fill" />

      <HeadA />
    </Shell>
  )
}

/* ---------- B: minimal geometric, editorial ---------- */

const ROUND_HAND = <circle cx="-4" cy="46.4" r="3.7" className="eb-skin" />

function CharacterB() {
  return (
    <Shell>
      {/* straight trousers, loafers as solid shapes */}
      <path d="M-16 -62L-14.5 -7H-3L-1 -62Z" className="eb-chip" />
      <path d="M1 -62L3 -7H14.5L16 -62Z" className="eb-chip" />
      <path d="M-15.8 -6.6H-3.2Q-0.4 -3 -3.4 0.8H-17.6Q-19.4 -3 -15.8 -6.6Z" className="eb-ink-fill" />
      <path d="M3.2 -6.6H15.8Q19.4 -3 17.6 0.8H3.4Q0.4 -3 3.2 -6.6Z" className="eb-ink-fill" />

      <Arms art={<Tube cloth="cloth" w={10} hand={ROUND_HAND} />} />

      {/* a boxy blazer over a turtleneck: wide shoulders, narrow hips */}
      <path d="M-20 -62L-25 -110Q-25.5 -118 -17 -119.5L-5.5 -122L0 -109L5.5 -122L17 -119.5Q25.5 -118 25 -110L20 -62Z" className="eb-cloth" />
      <path d="M-5.5 -122L0 -109L5.5 -122Q0 -119 -5.5 -122Z" className="eb-chip" />
      <path d="M0 -109V-62" className="eb-thin" />
      <circle cx="-1.8" cy="-86" r="1.5" className="eb-ink-fill" />
      <circle cx="-15" cy="-108" r="2.2" className="eb-accdot" />

      <Head>
        <path d="M-5.6 -136V-122H5.6V-136Z" className="eb-skin" />
        <path d="M-6.4 -128Q0 -124 6.4 -128V-121H-6.4Z" className="eb-chip" />
        <circle cx="0" cy="-150" r="15" className="eb-skin" />
        {/* a half-disc of hair with a bun, and one small hoop */}
        <path d="M-15.6 -151Q-16 -167 0 -167Q16 -167 15.6 -151Q10 -158.5 -1.5 -159.5Q-9.5 -158.5 -15.6 -151Z" className="eb-hair" />
        <circle cx="5.5" cy="-171.5" r="5.6" className="eb-hair" />
        <circle cx="-15.4" cy="-145.6" r="2" className="eb-glass" />
        <path d="M-9.8 -154.2L-3.2 -155.2 M3.2 -155.2L9.8 -154.2" className="eb-brow" />
        <Eyes x={6.1} y={-148.6} rx={2.2} ry={2.2} />
        <path d="M-4.2 -140.6Q0 -137 4.2 -140.6" className="eb-fline eb-smile" />
      </Head>
    </Shell>
  )
}

/* ---------- C: playful, still professional ---------- */

const BIG_HAND = (
  <>
    <circle cx="-4" cy="46.6" r="4.2" className="eb-skin" />
    <path d="M-7.4 44.6Q-10 43.4 -9 40.6" className="eb-thin" />
  </>
)

function CharacterC() {
  return (
    <Shell>
      {/* relaxed jeans, one knee a little out, chunky sneakers with a white sole */}
      <path d="M-18 -64L-17 -9H-2L-2 -64" className="eb-fill" />
      <path d="M2 -64L5 -9H20L18 -64" className="eb-fill" />
      <path d="M-17.2 -16H-2.2 M5.2 -16H19.6" className="eb-thin" />
      <ellipse cx="-9.5" cy="-3.4" rx="10.5" ry="5.8" className="eb-ink-fill" /><ellipse cx="12.5" cy="-3.4" rx="10.5" ry="5.8" className="eb-ink-fill" />
      <path d="M-19 -0.8H0 M3 -0.8H22" className="eb-sole" />

      <Arms art={<Tube cloth="chip" w={11.5} rolled hand={BIG_HAND} />} />

      {/* an open overshirt over an accent tee */}
      <path d="M-4.5 -63L-8.5 -119Q0 -113 8.5 -119L4.5 -63Z" className="eb-cloth" />
      <path d="M-24 -63Q-28 -96 -23 -112L-8.5 -119L-4.5 -63Q-14 -60 -24 -63Z" className="eb-fill" />
      <path d="M24 -63Q28 -96 23 -112L8.5 -119L4.5 -63Q14 -60 24 -63Z" className="eb-fill" />
      <path d="M-22 -100H-12 M22 -100H12" className="eb-thin" />

      {/* headphones resting round the neck */}
      <path d="M-15.5 -111Q-15 -127 0 -127Q15 -127 15.5 -111" className="eb-ink" strokeWidth="2.4" />
      <rect x="-20" y="-113" width="9" height="13" rx="4" className="eb-accfill" /><rect x="11" y="-113" width="9" height="13" rx="4" className="eb-accfill" />

      <Head>
        <path d="M-5.5 -134V-122H5.5V-134Z" className="eb-skin" />
        <path d="M-18 -151Q-21.5 -150 -20 -144.6Q-19 -143 -17.6 -144 M18 -151Q21.5 -150 20 -144.6Q19 -143 17.6 -144" className="eb-skin" />
        <path d="M-18 -150Q-18 -169 0 -169Q18 -169 18 -150Q18 -130 0 -130Q-18 -130 -18 -150Z" className="eb-skin" />
        {/* a cloud of curly hair */}
        <path d="M-17.6 -152Q-25 -156 -20 -164Q-19 -173 -10 -171Q-4 -180 4 -174Q12 -178 15 -170Q24 -167 20 -158Q22.5 -153 17.6 -152Q9 -161 -3 -159Q-12 -159 -17.6 -152Z" className="eb-hair" />
        <circle cx="-9" cy="-142.4" r=".7" className="eb-dotf" /><circle cx="-6.6" cy="-140.8" r=".7" className="eb-dotf" /><circle cx="-11.4" cy="-140.6" r=".7" className="eb-dotf" />
        {/* a lowered brow and a raised one, heavy relaxed lids, a lopsided grin with a dimple */}
        <path d="M-11.4 -156.2Q-7.2 -157.8 -3.2 -156 M3.2 -159.6Q7.6 -163 12 -158.6" className="eb-brow" />
        <Eyes x={7.2} y={-148.4} rx={3.1} ry={3.1}>
          <path d="M-10.3 -148.6Q-7.2 -153.4 -4.1 -148.6Z M4.1 -148.6Q7.2 -153.4 10.3 -148.6Z" className="eb-hair" />
        </Eyes>
        <path d="M-6.4 -139.4Q1.5 -132.8 9 -140" className="eb-fline eb-smile" />
        <path d="M9.4 -141.6Q11 -140.6 10.4 -138.6" className="eb-fline" />
      </Head>
    </Shell>
  )
}

/* ---------- Refined: the chosen direction, a creative developer in a casual hoodie ---------- */

const HAND_R = (
  <>
    <path d="M-8.6 40.5Q-10.8 47 -7.4 51.2Q-5 54 -2 52.4Q1 50.6 0.4 44.8L-0.4 40.5Z" className="eb-skin" />
    <path d="M-8.2 44Q-11.8 44.2 -11 48.4 M-5.2 48.8V52 M-2.8 48.4V51.8" className="eb-fline" style={{ strokeWidth: 1 }} />
  </>
)

/** The little workbench beside AI Builder: a laptop on a low crate, and three building blocks. */
/** The chair back, behind the builder: it is what makes him look seated. */
function Chair() {
  return (
    <g className="eb-chair" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-29 -64Q-31 -112 -22 -122H22Q31 -112 29 -64Z" className="eb-fill" />
      <path d="M0 -64V-8 M-20 -4H20" className="eb-ink" />
    </g>
  )
}

/** The desk in front of him with a laptop seen from behind (its logo glows during an exchange) and a coffee mug. */
function Desk() {
  return (
    <g className="eb-desk" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-70" y="-44" width="140" height="42" rx="2" className="eb-card" />
      <path d="M-58 -30H58 M-58 -17H58" className="eb-soft" />
      <rect x="-76" y="-50" width="152" height="6" rx="2" className="eb-card" />
      <path d="M-22 -79L-15 -122H15L22 -79Z" className="eb-glow" />
      <g transform="translate(0 -50)">
        <rect x="-22" y="-29" width="44" height="28" rx="3" className="eb-card" />
        <circle cx="0" cy="-15" r="3.6" className="eb-lap-screen" />
      </g>
      <g transform="translate(50 -50)">
        <path d="M-5 -9H5V-2Q5 0 3 0H-3Q-5 0 -5 -2Z" className="eb-card" />
        <path d="M5 -7H8Q10 -7 10 -4.5T8 -2H5" className="eb-ink" style={{ fill: 'none' }} />
        <path d="M-2 -12Q-4 -15 -2 -18 M2 -12Q0 -15 2 -18" className="eb-steam eb-soft" />
      </g>
    </g>
  )
}

function Bench() {
  return (
    <g className="eb-bench" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(56 0)">
        <path d="M-15 -10H15 M-11 -10V0 M11 -10V0" className="eb-ink" />
        <path d="M-14.5 -11.4H14.5L12.6 -10H-12.6Z" className="eb-card" />
        <rect x="-12" y="-30" width="24" height="18.6" rx="2.2" className="eb-card" />
        <rect x="-9.6" y="-27.6" width="19.2" height="13.8" rx="1.2" className="eb-lap-screen" />
        <path d="M-6.4 -23.6H3 M-6.4 -20H-1.4 M1.4 -20H5.6" className="eb-acc" style={{ strokeWidth: 1.2 }} />
      </g>
      <g transform="translate(-50 0)">
        <rect x="-11" y="-10" width="10" height="10" rx="1.6" className="eb-chip" />
        <rect x="1" y="-10" width="10" height="10" rx="1.6" className="eb-accfill" />
        <g className="eb-bblock"><rect x="-5" y="-21" width="10" height="10" rx="1.6" className="eb-fill" /></g>
      </g>
    </g>
  )
}

function CharacterR() {
  return (
    <Shell bench={<Bench />}>
      {/* relaxed jeans with turned-up cuffs (the right foot a little out), sneakers with an accent toe */}
      <path d="M-19 -64Q-19.5 -36 -16.5 -9H-3Q-1.5 -36 -1.5 -64" className="eb-jean" />
      <path d="M1.5 -64Q2.5 -36 4.5 -9H18Q20.5 -36 19 -64" className="eb-jean" />
      <path d="M-16.8 -16H-3.2 M4.8 -16H18.6" className="eb-thin" />
      <ellipse cx="-10" cy="-3.2" rx="10.4" ry="5.6" className="eb-ink-fill" /><ellipse cx="12.5" cy="-3.2" rx="10.4" ry="5.6" className="eb-ink-fill" />
      <path d="M-19.6 -0.6H-0.6 M2.4 -0.6H22.6" className="eb-sole" />
      <path d="M-17 -5.8Q-12 -9 -6 -6.4 M7.6 -5.8Q12.6 -9 18.6 -6.4" className="eb-acc" style={{ strokeWidth: 1.5 }} />

      <Arms art={<Tube cloth="cloth" w={10.4} rolled hand={HAND_R} />} />

      {/* a pullover hoodie: sloping shoulders, a pocket, the hood bunched round the neck, drawstrings, a tiny </> */}
      <path d="M-22.5 -63Q-27.5 -92 -25 -110Q-22 -119 -12 -120Q0 -121 12 -120Q22 -119 25 -110Q27.5 -92 22.5 -63Q0 -57.5 -22.5 -63Z" className="eb-cloth" />
      <path d="M-22.2 -66.6Q0 -61 22.2 -66.6" className="eb-thin" />
      <path d="M-13 -84Q0 -88.6 13 -84L11 -69.6Q0 -66 -11 -69.6Z" className="eb-thin" />
      <path d="M-12.5 -121Q-15.5 -130.5 -6.5 -131.5Q0 -126 6.5 -131.5Q15.5 -130.5 12.5 -121Q0 -116 -12.5 -121Z" className="eb-cloth" />
      <path d="M-4 -118Q-5.4 -106 -4.2 -97.5 M4 -118Q5.4 -106 4.2 -97.5" className="eb-thin" />
      <circle cx="-4.2" cy="-96.6" r="1.3" className="eb-ink-fill" /><circle cx="4.2" cy="-96.6" r="1.3" className="eb-ink-fill" />
      <path d="M-13 -106L-16.6 -102.4L-13 -98.8 M-8 -106L-4.4 -102.4L-8 -98.8" className="eb-acc" style={{ strokeWidth: 1.3 }} />

      <Head>
        <path d="M-5.4 -136V-122H5.4V-136Z" className="eb-skin" />
        <path d="M-15.4 -151.6Q-19.4 -150.8 -18 -145.4Q-17 -143.4 -15.2 -145 M15.4 -151.6Q19.4 -150.8 18 -145.4Q17 -143.4 15.2 -145" className="eb-skin" />
        <path d="M-15.8 -151Q-15.8 -168.4 0 -168.4Q15.8 -168.4 15.8 -151Q15.8 -131 0 -131Q-15.8 -131 -15.8 -151Z" className="eb-skin" />
        {/* tousled, swept-up wavy hair with a short side */}
        <path d="M-16.4 -150.4Q-19.4 -169 -5 -171.4Q-3 -178.4 4.6 -176Q9 -181.4 14.6 -174.6Q23 -170 17.6 -157.4L15.8 -151.6Q11.8 -159 4 -160.6Q-5.6 -161 -11.6 -153.6L-14 -145.6Q-16.2 -146.6 -16.4 -150.4Z" className="eb-hair" />
        <path d="M14.8 -157L19.4 -165.6" className="eb-acc" style={{ strokeWidth: 2.2 }} />
        {/* brows: one raised, a little mischief */}
        <path d="M-11 -157Q-6.6 -159.4 -2.6 -157" className="eb-brow" /><path d="M3 -159.2Q7.4 -163 11.6 -158.6" className="eb-brow" />
        <Eyes x={6.2} y={-149} rx={2.6} ry={2.4}>
          <path d="M-9.4 -150.8Q-6.2 -154 -3 -150.8 M3 -150.8Q6.2 -154 9.4 -150.8" className="eb-fline" style={{ strokeWidth: 1.1 }} />
        </Eyes>
        <path d="M0.5 -148.2Q3 -144.4 -0.2 -143.2" className="eb-fline" style={{ strokeWidth: 1.2 }} />
        <path d="M-5.8 -138.2Q0.2 -133.4 6.2 -139" className="eb-fline eb-smile" />
        <path d="M-7.6 -141.4Q-8.6 -139.4 -7.4 -137.4 M7.8 -142.2Q8.8 -140.2 7.8 -138.2" className="eb-fline" style={{ strokeWidth: 1 }} />
      </Head>
    </Shell>
  )
}

/* ---------- Me: drawn from the portfolio photo (see app/public/images/jayanth-640.webp) ---------- */

/**
 * What was taken from the photo: an oval face with a defined jaw, medium-brown skin, a full head of
 * short dark curls with a round outline, strong dark brows, warm smiling eyes behind clear
 * rectangular glasses with thin light frames, a neat moustache and short beard, a wide friendly
 * smile, and visible ears. The skin, hair, beard and frame colours are flat values in `.eb-me`
 * (hero-lab.css). Headphones are optional (`headphones`); the study compares both.
 */
/** The portrait's body: relaxed jeans, sneakers, a plain pullover hoodie with the little rising line chart from the t-shirt in the photo. */
function BodyMe({ seated = false }: { seated?: boolean }) {
  return (
    <>
      {!seated && <>
      {/* relaxed jeans with turned-up cuffs, sneakers */}
      <path d="M-19 -64Q-19.5 -36 -16.5 -9H-3Q-1.5 -36 -1.5 -64" className="eb-jean" />
      <path d="M1.5 -64Q2.5 -36 4.5 -9H18Q20.5 -36 19 -64" className="eb-jean" />
      <path d="M-16.8 -16H-3.2 M4.8 -16H18.6" className="eb-thin" />
      <ellipse cx="-10" cy="-3.2" rx="10.4" ry="5.6" className="eb-ink-fill" /><ellipse cx="12.5" cy="-3.2" rx="10.4" ry="5.6" className="eb-ink-fill" />
      <path d="M-19.6 -0.6H-0.6 M2.4 -0.6H22.6" className="eb-sole" />
      <path d="M-17 -5.8Q-12 -9 -6 -6.4 M7.6 -5.8Q12.6 -9 18.6 -6.4" className="eb-acc" style={{ strokeWidth: 1.5 }} />
      </>}

      <Arms art={<Tube cloth="cloth" w={10.4} rolled hand={HAND_R} />} />

      {/* a plain pullover hoodie: sloping shoulders, the hood bunched at the neck, two soft folds,
          and the little rising line chart from the t-shirt in the photo */}
      <path d="M-22.5 -63Q-27.5 -92 -25 -110Q-22 -119 -12 -120Q0 -121 12 -120Q22 -119 25 -110Q27.5 -92 22.5 -63Q0 -57.5 -22.5 -63Z" className="eb-cloth" />
      <path d="M-22.2 -66.6Q0 -61 22.2 -66.6" className="eb-thin" />
      <path d="M-12.5 -121Q-15.5 -130.5 -6.5 -131.5Q0 -126 6.5 -131.5Q15.5 -130.5 12.5 -121Q0 -116 -12.5 -121Z" className="eb-cloth" />
      <path d="M-4 -118Q-5.4 -108 -4.4 -100 M4 -118Q5.4 -108 4.4 -100" className="eb-thin" />
      <path d="M-17 -80Q-11 -84.4 -6 -80 M8 -78Q13 -81.6 18 -77.4" className="eb-fold" />
      <path d="M-6 -90L-2.6 -95L0.6 -91L4.4 -97.4 M2 -97.6H4.8V-94.8" className="eb-acc" style={{ strokeWidth: 1.2 }} />

    </>
  )
}

function CharacterMe({ headphones = false }: { headphones?: boolean }) {
  return (
    <Shell bench={<Desk />} me>
      <BodyMe />

      <Head>
        <path d="M-5.2 -137V-122H5.2V-137Z" className="eb-skin" />
        {/* ears, then the face: an oval with a defined jaw */}
        <path d="M-16.6 -152Q-20.8 -151 -19.4 -145.4Q-18.4 -143.4 -16.4 -144.6 M16.6 -152Q20.8 -151 19.4 -145.4Q18.4 -143.4 16.4 -144.6" className="eb-skin" />
        <path d="M-17 -150Q-17 -168.5 0 -168.5Q17 -168.5 17 -150Q17 -139 9.6 -133Q0 -130.2 -9.6 -133Q-17 -139 -17 -150Z" className="eb-skin" />
        {/* a short beard along the jaw and chin, and a neat moustache */}
        <path d="M-16.8 -147Q-17.2 -138 -9.6 -133.4Q0 -130.8 9.6 -133.4Q17.2 -138 16.8 -147Q15.4 -142 12 -139.6Q8 -137.4 0 -137.6Q-8 -137.4 -12 -139.6Q-15.4 -142 -16.8 -147Z" className="eb-beard" />
        <path d="M-8 -141Q-4 -144.6 0 -142.8Q4 -144.6 8 -141Q4 -139.4 0 -140.4Q-4 -139.4 -8 -141Z" className="eb-beard" />
        {/* the smile */}
        <path d="M-6.6 -139.2Q0 -132.2 6.6 -139.2Q0 -136.6 -6.6 -139.2Z" className="eb-teeth eb-smile" />
        {/* curly hair: one round mass with six clear curls and a scooped hairline */}
        <path d="M-17.6 -146Q-18.4 -156 -18.6 -160Q-23 -162.6 -20 -168.6Q-20.4 -175.4 -13 -175.6Q-10 -182.4 -3 -180.4Q3 -184.6 9 -179.4Q17.4 -179.6 17.6 -171.4Q22.4 -166.4 18.8 -160.4Q18.6 -155 17.6 -146Q16.8 -152.6 15.6 -155.6Q11 -162 0 -162.4Q-11 -162 -15.6 -155.6Q-16.8 -152.6 -17.6 -146Z" className="eb-hair" />
        <path d="M-12.4 -169.6Q-8.6 -173.4 -4.6 -169.8 M1.4 -173.6Q5.6 -177.4 9.6 -173.4 M-18 -165Q-15.2 -168.4 -12 -165.6 M11.4 -166Q15.2 -169.6 18 -165.4" className="eb-curl" />
        {/* brows, then clear rectangular glasses, then eyes */}
        <path d="M-12 -156.8Q-7 -159.6 -2.6 -157.4 M2.6 -157.8Q7.4 -160.2 12 -156.8" className="eb-brow eb-brow-me" />
        <Eyes x={6.8} y={-149.6} rx={2.9} ry={1.9} pr={1.4}>
          <path d="M-9.8 -150.2Q-6.8 -152.8 -3.8 -150.2 M3.8 -150.2Q6.8 -152.8 9.8 -150.2" className="eb-fline" style={{ strokeWidth: 1.1 }} />
          <path d="M-9.2 -146.8Q-6.8 -145.2 -4.4 -146.8 M4.4 -146.8Q6.8 -145.2 9.2 -146.8" className="eb-fline" style={{ strokeWidth: .9 }} />
        </Eyes>
        <rect x="-11.9" y="-153.6" width="10" height="7.6" rx="2.2" className="eb-frame" /><rect x="1.9" y="-153.6" width="10" height="7.6" rx="2.2" className="eb-frame" />
        <path d="M-1.9 -151Q0 -152.2 1.9 -151 M-11.9 -151.4L-16.4 -151.8 M11.9 -151.4L16.4 -151.8" className="eb-frame-line" />
        {/* a broad, soft nose */}
        <path d="M0.5 -147.4Q3 -143.8 -0.6 -143" className="eb-fline" style={{ strokeWidth: 1.1 }} />
        {headphones && (
          <g className="eb-hp">
            <path d="M-20.2 -150Q-21 -190 0 -190Q21 -190 20.2 -150" className="eb-hp-band" />
            <rect x="-24" y="-154.4" width="6.4" height="13" rx="3.2" className="eb-accfill" /><rect x="17.6" y="-154.4" width="6.4" height="13" rx="3.2" className="eb-accfill" />
          </g>
        )}
      </Head>
    </Shell>
  )
}

/* ---------- Developer: the portrait's hoodie and curly hair with the hand-drawn developer's face ---------- */

/** The hand-drawn developer's face (A) under the portrait's curly hair: round glasses, a raised brow, a smirk, no beard. */
function HeadCurlyDev() {
  return (
    <Head>
      <path d="M-5.5 -136V-122H5.5V-136Z" className="eb-skin" />
      <path d="M-15.3 -152Q-19.5 -151 -18 -145.5Q-16.8 -143.5 -15 -145 M15.3 -152Q19.5 -151 18 -145.5Q16.8 -143.5 15 -145" className="eb-skin" />
      <path d="M-15.5 -150Q-15.5 -168 0 -168Q15.5 -168 15.5 -150Q15.5 -131 0 -131Q-15.5 -131 -15.5 -150Z" className="eb-skin" />
      {/* the portrait's curls: one round mass with six clear curls and a scooped hairline, narrowed to fit this face */}
      <g transform="scale(.91 1)">
        <path d="M-17.6 -146Q-18.4 -156 -18.6 -160Q-23 -162.6 -20 -168.6Q-20.4 -175.4 -13 -175.6Q-10 -182.4 -3 -180.4Q3 -184.6 9 -179.4Q17.4 -179.6 17.6 -171.4Q22.4 -166.4 18.8 -160.4Q18.6 -155 17.6 -146Q16.8 -152.6 15.6 -155.6Q11 -162 0 -162.4Q-11 -162 -15.6 -155.6Q-16.8 -152.6 -17.6 -146Z" className="eb-hair" />
        <path d="M-12.4 -169.6Q-8.6 -173.4 -4.6 -169.8 M1.4 -173.6Q5.6 -177.4 9.6 -173.4 M-18 -165Q-15.2 -168.4 -12 -165.6 M11.4 -166Q15.2 -169.6 18 -165.4" className="eb-curl" />
      </g>
      <path d="M15.4 -153L19.6 -161" className="eb-acc" strokeWidth="2.2" />
      <path d="M-10 -156Q-6.5 -158 -2.8 -156.2 M3 -158.2Q7 -161 11 -157.4" className="eb-brow" />
      <Eyes x={6.2} y={-149} rx={2.4} ry={2.2} />
      <circle cx="-6.2" cy="-149" r="5.6" className="eb-glass" /><circle cx="6.2" cy="-149" r="5.6" className="eb-glass" />
      <path d="M-0.6 -149.6Q0 -150.6 0.6 -149.6 M-11.8 -149.8L-15.2 -150.4 M11.8 -149.8L15.2 -150.4" className="eb-glass" />
      <path d="M0.6 -148Q3 -144.5 0 -143" className="eb-fline" />
      <path d="M-4.2 -138.6Q1.5 -135.2 6.4 -139.6" className="eb-fline eb-smile" />
    </Head>
  )
}

function CharacterDev() {
  return (
    <Shell bench={<Chair />} front={<Desk />} me>
      <g transform="translate(0 12)" className="eb-seated">
        <BodyMe seated />
        <HeadCurlyDev />
      </g>
    </Shell>
  )
}

export const CHARACTERS: { id: CharacterId; short: string; name: string; note: string; study?: boolean; hidden?: boolean }[] = [
  { id: 'dev', short: 'Developer', name: 'Developer (curls + hand-drawn face)', note: 'The portrait hoodie and curly hair, with the hand-drawn developer face: round glasses, one raised brow, a smirk, no beard. Skin tone from your photo.', study: true },
  { id: 'me', short: 'Me', name: 'Portrait (from your photo)', note: 'Oval face, medium-brown skin, short dark curls, strong brows, clear rectangular glasses, a neat moustache and short beard, a warm smile. No headphones. The little line chart on the hoodie comes from your t-shirt.', study: true },
  { id: 'mehp', short: 'Me + headphones', name: 'Portrait + headphones', note: 'The same portrait with over-ear headphones, only to compare. The band has to float above the curls and the cups get large, so the head grows and the silhouette gets busy. Left out.', hidden: true },
  { id: 'refined', short: 'Refined', study: true, name: 'Refined · Creative developer', note: 'The previous direction: a casual hoodie, wavy swept-up hair, a raised brow and a natural smile.' },
  { id: 'classic', short: 'Current', study: true, name: 'Current (fallback)', note: 'The original: a round head and beanie on a hoodie and straight legs. Kept as it is.' },
  { id: 'a', short: 'A', name: 'A · Hand-drawn developer', note: 'Round glasses, a swept messy fringe, one raised brow, a pencil behind the ear, a hoodie with the hood bunched at the neck, rolled sleeves, sneakers.' },
  { id: 'b', short: 'B', name: 'B · Editorial geometric', note: 'Flat shapes and a strong silhouette: wide-shoulder blazer over a turtleneck, a half-disc of hair with a bun, a small hoop, loafers.' },
  { id: 'c', short: 'C', name: 'C · Playful, relaxed', note: 'Curly hair, heavy relaxed lids, a lopsided grin with a dimple, headphones round the neck, an open overshirt, chunky sneakers.' },
]

/** The character to draw; every one fits the same rig. */
export function Character({ id }: { id: CharacterId }) {
  if (id === 'dev') return <CharacterDev />
  if (id === 'me') return <CharacterMe />
  if (id === 'mehp') return <CharacterMe headphones />
  if (id === 'refined') return <CharacterR />
  if (id === 'a') return <CharacterA />
  if (id === 'b') return <CharacterB />
  if (id === 'c') return <CharacterC />
  return <ClassicBuilder />
}
