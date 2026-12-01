import { useState } from 'react'
import { CHARACTERS, Character } from './BuilderCharacters'

/**
 * Concept 4: a side-by-side look at the candidate AI Builder characters, with no islands, so the
 * drawings can be judged on their own. The pose buttons apply the same poses the ecosystem uses
 * (they only set data-look on each drawing; the arms and head are the real rig). "Play the motion"
 * adds the exchange animations too, so you can check each character moves well.
 */
const POSES: { id: string; label: string }[] = [
  { id: 'none', label: 'Rest' },
  { id: 'gen', label: 'GenAI' },
  { id: 'speech', label: 'Speech' },
  { id: 'cv', label: 'Vision' },
  { id: 'data', label: 'Data' },
]

export function CharacterStudy() {
  const [pose, setPose] = useState('none')
  const [motion, setMotion] = useState(false)
  return (
    <figure className="surface eb-study" aria-label="AI Builder character studies">
      <div className="eb-poses" role="group" aria-label="Pose">
        <span className="t-kicker">Pose</span>
        {POSES.map(p => (
          <button key={p.id} type="button" className="eb-pickbtn" aria-pressed={pose === p.id} onClick={() => setPose(p.id)}>{p.label}</button>
        ))}
        <label className="eb-toggle"><input type="checkbox" checked={motion} onChange={e => setMotion(e.target.checked)} /> Play the motion</label>
      </div>
      <div className="eb-chars">
        <div className="eb-char">
          <img src="/images/jayanth-320.webp" alt="The reference photo from the portfolio" className="eb-ref" width="320" height="400" />
          <p className="eb-char-name">Reference</p>
          <p className="eb-char-note">The photo already on your portfolio, used as the reference for the portrait.</p>
        </div>
        {CHARACTERS.filter(c => c.study).map(c => (
          <div key={c.id} className="eb-char">
            <svg viewBox="-80 -190 160 204" className={motion ? 'eb-svg' : undefined} role="img" aria-label={c.name} data-look={pose}>
              <Character id={c.id} />
            </svg>
            <p className="eb-char-name">{c.name}</p>
            <p className="eb-char-note">{c.note}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}
