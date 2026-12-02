import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LANGS, getContent, profile } from '@/content'
import { DoitView } from './DoitView'
import { HomeView } from './HomeView'

describe.each(LANGS)('HomeView (%s)', (lang) => {
  const t = getContent(lang)

  it('renders one h1 with the headline', () => {
    render(<HomeView lang={lang} t={t} />)
    const h1 = screen.getAllByRole('heading', { level: 1 })
    expect(h1).toHaveLength(1)
    expect(h1[0]).toHaveTextContent(t.hero.marked)
  })

  it('lists every split and every role', () => {
    render(<HomeView lang={lang} t={t} />)
    const results = within(screen.getByRole('region', { name: t.splits.heading }))
    for (const split of t.splits.items) expect(results.getByText(split.value)).toBeInTheDocument()
    for (const role of t.experience.roles) {
      for (const client of role.clients ?? []) {
        for (const stat of client.stats ?? []) expect(screen.getByText(stat.label)).toBeInTheDocument()
      }
      if (role.line) expect(screen.getByText(role.line)).toBeInTheDocument()
    }
    for (const item of t.building.items) expect(screen.getByRole('heading', { name: new RegExp(item.name) })).toBeInTheDocument()
    for (const role of t.experience.roles) expect(screen.getByRole('heading', { name: new RegExp(role.company) })).toBeInTheDocument()
  })

  it('links to the case study and to the other language', () => {
    render(<HomeView lang={lang} t={t} />)
    const other = lang === 'en' ? 'es' : 'en'
    expect(screen.getByRole('link', { name: new RegExp(t.doitTeaser.cta) })).toHaveAttribute('href', `/${lang}/doit`)
    expect(screen.getByRole('link', { name: t.nav.switchTo })).toHaveAttribute('href', `/${other}`)
  })

  it('shows the email and never a phone number', () => {
    const { container } = render(<HomeView lang={lang} t={t} />)
    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute('href', `mailto:${profile.email}`)
    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
  })
})

describe.each(LANGS)('DoitView (%s)', (lang) => {
  const t = getContent(lang)

  it('gives every screenshot alt text and a caption', () => {
    render(<DoitView lang={lang} t={t} />)
    for (const shot of [...t.doit.screens.web, ...t.doit.screens.mobile]) {
      expect(screen.getByAltText(shot.alt)).toBeInTheDocument()
      expect(screen.getByText(shot.caption)).toBeInTheDocument()
    }
  })

  it('keeps the language switch on the case study', () => {
    render(<DoitView lang={lang} t={t} />)
    const other = lang === 'en' ? 'es' : 'en'
    const nav = screen.getByRole('navigation')
    expect(within(nav).getByRole('link', { name: t.nav.switchTo })).toHaveAttribute('href', `/${other}/doit`)
  })

  it('links out to the live product', () => {
    render(<DoitView lang={lang} t={t} />)
    expect(screen.getByRole('link', { name: new RegExp(t.doit.cta.button) })).toHaveAttribute('href', profile.doitApp)
  })
})
