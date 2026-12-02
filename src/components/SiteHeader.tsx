import Link from 'next/link'
import type { Content, Lang } from '@/content'

type Props = { lang: Lang; t: Content; path?: '' | '/doit' }

export function SiteHeader({ lang, t, path = '' }: Props) {
  const other: Lang = lang === 'en' ? 'es' : 'en'
  const home = `/${lang}`

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="wordmark" href={home}>
          RZ<span className="sr-only">, Roberto Zapata</span>
        </Link>
        <nav className="site-nav" aria-label={lang === 'es' ? 'Principal' : 'Main'}>
          <Link href={`${home}#results`}>{t.nav.results}</Link>
          <Link href={`${home}/doit`} aria-current={path === '/doit' ? 'page' : undefined}>
            {t.nav.doit}
          </Link>
          <Link href={`${home}#experience`}>{t.nav.experience}</Link>
          <Link href={`${home}#toolkit`}>{t.nav.toolkit}</Link>
          <Link href={`${home}#contact`}>{t.nav.contact}</Link>
          <Link className="lang" href={`/${other}${path}`} hrefLang={other} lang={other}>
            {t.nav.switchTo}
          </Link>
        </nav>
      </div>
    </header>
  )
}
