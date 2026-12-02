import { en } from './en'
import { es } from './es'
import type { Content, Lang } from './types'

export * from './types'

export const SITE_URL = 'https://roberto-zapata-portafolio.vercel.app'

export const profile = {
  name: 'Roberto Zapata',
  email: 'robertozapataz25@gmail.com',
  linkedin: 'https://www.linkedin.com/in/robertoczapata',
  github: 'https://github.com/RobertoCZapata',
  repo: 'https://github.com/RobertoCZapata/roberto-zapata-portafolio',
  doitApp: 'https://app.doitapp.co',
} as const

const dictionaries: Record<Lang, Content> = { en, es }

export function getContent(lang: Lang): Content {
  return dictionaries[lang]
}
