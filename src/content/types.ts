export const LANGS = ['en', 'es'] as const
export type Lang = (typeof LANGS)[number]

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value)
}

export interface Split {
  label: string
  value: string
  title: string
  detail: string
}

export interface ClientWork {
  client: string
  context: string
  stats?: { value: string; label: string }[]
  points: string[]
}

export interface Role {
  company: string
  title: string
  period: string
  place: string
  summary?: string
  clients?: ClientWork[]
  /** Earlier roles are told in one line. */
  line?: string
}

export interface Shot {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

export interface Content {
  meta: { title: string; description: string; doitTitle: string; doitDescription: string }
  nav: { results: string; doit: string; experience: string; toolkit: string; contact: string; skip: string; switchTo: string }
  hero: { kicker: string; before: string; marked: string; lede: string; cta: string; secondary: string }
  splits: { heading: string; note: string; items: Split[] }
  doitTeaser: { eyebrow: string; title: string; body: string; cta: string; shotAlt: string }
  building: {
    heading: string
    note: string
    items: { name: string; tagline: string; status: string; period: string; role: string; summary: string; points: string[]; stack: string[] }[]
  }
  experience: { heading: string; roles: Role[] }
  toolkit: {
    heading: string
    groups: { name: string; items: string[] }[]
    certsHeading: string
    certsIssuer: string
    certs: string[]
    educationHeading: string
    education: string
    languagesHeading: string
    languages: string
  }
  contact: { heading: string; body: string; emailLabel: string; elsewhere: string }
  footer: { built: string; source: string }
  doit: {
    back: string
    eyebrow: string
    title: string
    intro: string
    facts: { value: string; label: string }[]
    problem: { heading: string; paragraphs: string[] }
    role: { heading: string; intro: string; points: string[] }
    screens: { heading: string; note: string; web: Shot[]; mobile: Shot[] }
    architecture: {
      heading: string
      intro: string
      clients: { name: string; tech: string }[]
      contract: { name: string; tech: string }
      api: { name: string; tech: string }
      services: string[]
    }
    decisions: { heading: string; items: { title: string; body: string }[] }
    testing: { heading: string; body: string; items: { value: string; label: string }[] }
    cta: { heading: string; body: string; button: string }
  }
}
