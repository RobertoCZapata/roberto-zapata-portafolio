import { describe, expect, it } from 'vitest'
import { LANGS, getContent, isLang, profile } from '.'

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
  }
  return typeof value
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

describe('content', () => {
  it('has the same structure in every language', () => {
    expect(shape(getContent('es'))).toEqual(shape(getContent('en')))
  })

  it.each(LANGS)('has no empty strings in %s', (lang) => {
    expect(strings(getContent(lang)).filter((text) => text.trim() === '')).toEqual([])
  })

  it('keeps the numbers identical across languages', () => {
    const values = (lang: 'en' | 'es') => getContent(lang).splits.items.map((split) => split.value)
    expect(values('es')).toEqual(values('en'))
    expect(getContent('es').doit.facts.map((f) => f.value)).toEqual(getContent('en').doit.facts.map((f) => f.value))
  })

  it.each(LANGS)('calls the product Doit, never by its old name, in %s', (lang) => {
    expect(strings(getContent(lang)).join(' ')).not.toMatch(/training ai/i)
  })

  it('points every profile link at https', () => {
    const { name, email, ...links } = profile
    expect(name).toBe("Roberto Zapata")
    expect(email).toMatch(/^[^@\s]+@[^@\s]+$/)
    for (const url of Object.values(links)) expect(url).toMatch(/^https:\/\//)
  })

  it('recognises supported languages only', () => {
    expect(isLang('en')).toBe(true)
    expect(isLang('fr')).toBe(false)
  })
})
