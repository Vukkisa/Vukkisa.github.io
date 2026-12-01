import { useEffect, useState, type ComponentType, type KeyboardEvent } from 'react'
import { intro, site } from '../data/content'
import { toggleTheme, usePrefs } from '../lib/prefs'
import { usePauseOffscreen } from '../hooks/usePauseOffscreen'
import { AIEcosystemHero } from './AIEcosystemHero'
import { DataIntelligenceHero } from './DataIntelligenceHero'
import { AICommandCenterHero } from './AICommandCenterHero'
import { CharacterStudy } from './CharacterStudy'

/**
 * Temporary hero playground. Three alternative hero visuals share the same copy so they can be
 * compared side by side. Nothing here is imported by the homepage; delete app/hero-lab and
 * app/src/hero-lab to remove it.
 */
const CONCEPTS: { id: string; name: string; Hero: ComponentType; note: string }[] = [
  { id: 'ecosystem', name: 'AI Ecosystem', Hero: AIEcosystemHero, note: 'An illustrated world: AI Builder in the middle, four small islands around them, each with its own mascot. The most memorable of the three.' },
  { id: 'data', name: 'Data → Intelligence', Hero: DataIntelligenceHero, note: 'Messy input turns into structured output. Shows how each project works, lane by lane.' },
  { id: 'command', name: 'AI Command Center', Hero: AICommandCenterHero, note: 'An illustrated developer studio: a character at a desk, with a corner for each area of work. The most personal and the most to look at.' },
  { id: 'characters', name: 'Character study', Hero: CharacterStudy, note: 'Candidate looks for AI Builder, side by side with the current one, on the same rig. Pick a pose to check the arms and head. The chosen one goes into the ecosystem.' },
]

const fromHash = () => Math.max(0, CONCEPTS.findIndex(c => `#${c.id}` === window.location.hash))

export function HeroLab() {
  const prefs = usePrefs()
  const [i, setI] = useState(fromHash)
  usePauseOffscreen()

  useEffect(() => {
    const sync = () => setI(fromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const choose = (n: number) => {
    setI(n)
    history.replaceState(null, '', `#${CONCEPTS[n].id}`)
  }
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + CONCEPTS.length) % CONCEPTS.length
    choose(n)
    document.getElementById(`hl-tab-${CONCEPTS[n].id}`)?.focus()
  }
  const { Hero, note, id } = CONCEPTS[i]
  const nextTheme = prefs.theme === 'dark' ? 'light' : 'dark'

  return (
    <div className="hl-page">
      <header className="border-b border-line">
        <div className="hl-wrap hl-head">
          <p className="t-kicker">Hero lab</p>
          <div className="hl-actions">
            <button type="button" onClick={toggleTheme} className="btn btn-secondary btn-sm" aria-label={`Switch to ${nextTheme} theme`}>
              {prefs.theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <a href="/" className="btn btn-secondary btn-sm"><span aria-hidden="true">←</span> Back to portfolio</a>
          </div>
        </div>
      </header>

      <main id="main" className="hl-wrap hl-main">
        <div role="tablist" aria-label="Hero concepts" className="hl-tabs" onKeyDown={onKey}>
          {CONCEPTS.map((c, n) => (
            <button
              key={c.id}
              id={`hl-tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-controls="hl-panel"
              tabIndex={n === i ? 0 : -1}
              onClick={() => choose(n)}
              className="hl-tab"
            >
              <span className="hl-tab-n">{n + 1}</span> {c.name}
            </button>
          ))}
        </div>
        <p className="hl-note" aria-live="polite"><strong className="hl-note-name">{CONCEPTS[i].name}.</strong> {note}</p>

        <section id="hl-panel" role="tabpanel" aria-labelledby={`hl-tab-${id}`} className="hl-hero">
          <p className="t-kicker">{intro.now} · {site.location}</p>
          <h1 className="t-display hl-name">Jayanth Vukkisa</h1>
          <p className="hl-tagline">
            {intro.tagline.join(' ')}
          </p>
          <div className="hl-visual" data-loop>
            <Hero key={id} />
          </div>
        </section>

        <p className="hl-foot">
          Temporary playground. Every figure is an illustration built from the project descriptions on the main site, with no measured results.
          It is not linked from the portfolio and is not part of the production build.
        </p>
      </main>
    </div>
  )
}
