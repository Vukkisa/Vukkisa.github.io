/**
 * The résumé's source (resume/resume.html) must agree with the portfolio's verified facts in
 * app/src/data/content.ts, and the PDF the portfolio links to must exist where it links.
 * (The PDF's own text is checked by hand when it is regenerated: `npm run resume`. The source's wording follows the PDF.)
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { certifications, chapters, education, projects, site } from '../../app/src/data/content'

const html = readFileSync('resume/resume.html', 'utf8')
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ')

describe('résumé source', () => {
  it('has the contact details and links from the site', () => {
    for (const s of [site.email, site.url, site.github, site.linkedin.replace('https://', '')]) expect(html).toContain(s)
  })

  it('states the same roles, organisations and dates as the Journey', () => {
    for (const title of ['Data Developer', 'Associate Data Scientist']) expect(chapters.some(c => c.title.startsWith(title))).toBe(true)
    expect(text).toMatch(/Associate Data Scientist Intern, AiSpry Oct 2026 – Present/)
    expect(text).toMatch(/Data Developer, Tata Consultancy Services \(TCS\), Hyderabad Sep 2023 – Apr 2026/)
    expect(chapters.find(c => c.title === 'Data Developer')!.org).toContain('Sep 2023 – Apr 2026')
    expect(chapters.find(c => c.title.startsWith('Associate'))!.org).toContain('Oct 2026 – Present')
  })

  it('keeps every TCS result the portfolio states, and no number it does not', () => {
    for (const fact of ['2M+ customer records', 'by 25%', 'by 40%', 'Star of the Month']) expect(text).toContain(fact)
    // Every percentage in the résumé is one of the verified ones.
    expect([...text.matchAll(/\d+(?:\.\d+)?%/g)].map(m => m[0]).sort()).toEqual(['25%', '40%'])
  })

  it('lists the education and certifications from the site', () => {
    expect(text).toContain('Apr 2026 – Apr 2027')
    expect(text).toContain('CGPA 8.17')
    expect(education.map(e => e.org)).toEqual(['Jio Institute', 'B.V. Raju Institute of Technology'])
    for (const org of education.map(e => e.org)) expect(text).toContain(org)
    expect(certifications.join(' ')).toMatch(/HackerRank/)
    expect(text).toMatch(/SQL \(Advanced\), HackerRank, 2023/)
    expect(text).toMatch(/Full Stack Developer \(Python\), TalentSprint, 2023/)
  })

  it('covers the portfolio projects, with public links only where the portfolio has them', () => {
    for (const p of projects) expect(text).toContain(p.title === 'Railway speech recognition' ? 'speech-recognition pipeline' : p.title)
    for (const l of projects.flatMap(p => p.links).filter(l => /KnowYourRules$|AI_Surveillance$|ez-learn/.test(l.href))) {
      expect(html).toContain(l.href.replace('https://', '').replace(/\/$/, ''))
    }
    // Status follows the résumé PDF: KnowYourRules is completed and has a live demo.
    expect(text).toMatch(/Sep 2026 – Nov 2026 \(Completed\)/)
    expect(html).toContain('href="https://knowyourrules-api.vercel.app/"')
    // Claims stay honest: the fine-tuning is still running, and no benchmark numbers are claimed.
    expect(text).toMatch(/Currently fine-tuning Indic-Conformer/)
    // Both disclosures stay in the source (and in the PDF): KnowYourRules is not legal advice, and the AiSpry code is private.
    expect(text).toMatch(/states when a rule is not covered\. Not legal advice\./)
    expect(text).toMatch(/railway audio\. Company project; source code is not public\./)
    expect(text).not.toMatch(/Fine-tuned Indic-Conformer/)
    expect(text).not.toMatch(/\d+\s?FPS/i)   // no benchmark numbers are claimed for AI Surveillance
  })

  it('stays ATS-friendly: one column, no tables, images or scripts', () => {
    expect(html).not.toMatch(/<(table|img|svg|canvas|script)\b/i)
  })
})

describe('résumé PDF', () => {
  const pdf = site.resume.replace(/^\//, '')
  it('exists at the path the portfolio links to, and is a real PDF', () => {
    expect(existsSync(pdf)).toBe(true)
    expect(readFileSync(pdf).subarray(0, 5).toString()).toBe('%PDF-')
    expect(statSync(pdf).size).toBeGreaterThan(10_000)
  })
})
